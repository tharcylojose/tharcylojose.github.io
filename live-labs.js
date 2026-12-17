/* =========================================================================
   LIVE DATA ENGINEERING LABS (VIDEOS, LIVE SIMULATORS, ANIMATED TERMINAL,
   CLICKABLE NODE CODE INSPECTOR & WEBASSEMBLY SQLITE ENGINE)
   ========================================================================= */
(function () {
  const getLang = () => (typeof currentLang !== "undefined" ? currentLang : "pt");

  /* ---------------------------------------------------------
     1. PROJECT LIVE SHOWCASE CONFIG (VIDEO + TERMINAL + CODE)
     --------------------------------------------------------- */
  const SHOWCASE_PROJECTS = [
    {
      key: "ecommerce_stream",
      xray: "ecommerce",
      type: "video",
      videoSrc: "assets/demos/ecommerce-streamlit-live.mp4",
      posterSrc: "assets/demos/ecommerce-streamlit-live.png",
      repo: "https://github.com/tharcylojose/pipeline-ecommerce",
      endpoint: "http://localhost:8501 • PostgreSQL 16 (:5433) + Apache Kafka Live Stream",
      kpis: {
        pt: [
          ["INGESTÃO REAL KAFKA → PG16", "2.922 pedidos gravados ao vivo"],
          ["RECEITA BRUTA ACUMULADA", "R$ 1.220.474,14 (Ticket R$ 417,68)"],
          ["ATUALIZAÇÃO EM TEMPO REAL", "+840 eventos transmitidos no vídeo"]
        ],
        en: [
          ["REAL KAFKA → PG16 STREAM", "2,922 live orders persisted"],
          ["ACCUMULATED GROSS REVENUE", "R$ 1,220,474.14 (Avg R$ 417.68)"],
          ["LIVE STREAMING DELTA", "+840 events streamed in video"]
        ]
      },
      codeNodes: [
        {
          node: "01 • Kafka Producer (producer.py)",
          file: "python/producer.py",
          code: `from kafka import KafkaProducer\nimport json, uuid, random\n\nproducer = KafkaProducer(\n    bootstrap_servers="localhost:9092",\n    value_serializer=lambda v: json.dumps(v).encode("utf-8"),\n)\n\ndef gerar_pedido():\n    return {\n        "pedido_id": str(uuid.uuid4())[:8],\n        "cliente": fake.name(),\n        "categoria": random.choice(["Eletronicos", "Roupas", "Livros", "Casa", "Esportes"]),\n        "valor": round(random.uniform(20, 800), 2),\n    }\n\n# Publica evento em tempo real no tópico 'pedidos'\nproducer.send("pedidos", gerar_pedido())`
        },
        {
          node: "02 • Kafka Consumer → SQL (consumer.py)",
          file: "python/consumer.py",
          code: `consumer = KafkaConsumer(\n    "pedidos",\n    bootstrap_servers="localhost:9092",\n    value_deserializer=lambda v: json.loads(v.decode("utf-8")),\n    group_id="consumer-pedidos",\n)\n\nfor mensagem in consumer:\n    p = mensagem.value\n    cur.execute(\n        "INSERT INTO pedidos_raw (pedido_id, cliente, categoria, valor) VALUES (%s, %s, %s, %s)",\n        (p["pedido_id"], p["cliente"], p["categoria"], p["valor"]),\n    )\n    conn.commit()`
        },
        {
          node: "03 • Streamlit Dual-Mode (dashboard.py)",
          file: "python/dashboard.py",
          code: `pedidos = pd.read_sql("SELECT * FROM pedidos_raw ORDER BY criado_em DESC", pg_conn)\nanalytics = pd.read_sql(\n    "SELECT * FROM analytics_vendas_por_categoria ORDER BY calculado_em DESC",\n    pg_conn,\n)\n\nk1, k2, k3, k4 = st.columns(4)\nk1.metric("Total de Pedidos (Kafka Raw)", f"{len(pedidos):,}".replace(",", "."))\nk2.metric("Receita Bruta Acumulada", f"R$ {pedidos['valor'].sum():,.2f}")`
        }
      ]
    },
    {
      key: "ecommerce_airflow",
      xray: "ecommerce",
      type: "video",
      videoSrc: "assets/demos/ecommerce-airflow-live.mp4",
      posterSrc: "assets/demos/ecommerce-airflow-live.png",
      repo: "https://github.com/tharcylojose/pipeline-ecommerce",
      endpoint: "http://localhost:8080/dags/agregacao_vendas/grid • Apache Airflow 2.9",
      kpis: {
        pt: [
          ["DISPARO AO VIVO NO VÍDEO", "Queued → Running → Success"],
          ["HISTÓRICO DE EXECUÇÃO", "26+ runs consecutivos sem falha"],
          ["LOG REAL DA TASK", "5 categorias agregadas no Postgres"]
        ],
        en: [
          ["LIVE DAG TRIGGER IN VIDEO", "Queued → Running → Success"],
          ["EXECUTION HISTORY", "26+ consecutive green runs"],
          ["VERIFIED TASK LOG", "5 categories aggregated in Postgres"]
        ]
      },
      codeNodes: [
        {
          node: "01 • Definição da DAG (agregacao_dag.py)",
          file: "dags/agregacao_dag.py",
          code: `with DAG(\n    dag_id="agregacao_vendas",\n    default_args={"owner": "airflow", "retries": 1},\n    description="Agrega pedidos por categoria a partir do Kafka/Postgres",\n    schedule_interval=timedelta(minutes=5),\n    start_date=datetime(2026, 1, 1),\n    catchup=False,\n    tags=["ecommerce", "agregacao"],\n) as dag:\n    PythonOperator(\n        task_id="agregar_vendas_por_categoria",\n        python_callable=agregar_vendas_por_categoria,\n    )`
        },
        {
          node: "02 • Query Analítica SQL (PythonOperator)",
          file: "dags/agregacao_dag.py",
          code: `def agregar_vendas_por_categoria():\n    conn = get_postgres_connection()\n    cur = conn.cursor()\n    cur.execute('''\n        SELECT categoria, COUNT(*) AS total_pedidos, SUM(valor) AS valor_total\n        FROM pedidos_raw\n        GROUP BY categoria\n    ''')\n    for cat, total, soma in cur.fetchall():\n        cur.execute(\n            "INSERT INTO analytics_vendas_por_categoria (categoria, total_pedidos, valor_total) VALUES (%s, %s, %s)",\n            (cat, total, soma),\n        )\n    conn.commit()`
        },
        {
          node: "03 • DDL Relacional (schema.sql)",
          file: "sql/schema.sql",
          code: `CREATE TABLE IF NOT EXISTS pedidos_raw (\n    id SERIAL PRIMARY KEY,\n    pedido_id VARCHAR(50) NOT NULL,\n    cliente VARCHAR(150) NOT NULL,\n    categoria VARCHAR(50) NOT NULL,\n    valor NUMERIC(10, 2) NOT NULL,\n    criado_em TIMESTAMP NOT NULL DEFAULT NOW()\n);\n\nCREATE TABLE IF NOT EXISTS analytics_vendas_por_categoria (\n    id SERIAL PRIMARY KEY,\n    categoria VARCHAR(50) NOT NULL,\n    total_pedidos INT NOT NULL,\n    valor_total NUMERIC(12, 2) NOT NULL,\n    calculado_em TIMESTAMP NOT NULL DEFAULT NOW()\n);`
        }
      ]
    },
    {
      key: "lakehouse_api",
      xray: "lakehouse",
      type: "video",
      videoSrc: "assets/demos/lakehouse-fastapi-live.mp4",
      posterSrc: "assets/demos/lakehouse-fastapi-live.png",
      repo: "https://github.com/tharcylojose/ecommerce-lakehouse-cdc",
      endpoint: "http://localhost:8000/docs • FastAPI + PostgreSQL 16 (WAL) + MongoDB 7 (rs0)",
      kpis: {
        pt: [
          ["POSTGRESQL 16 (WAL CDC)", "41 clientes • 65 pedidos (R$ 207.596)"],
          ["MONGODB 7 REPLICA SET", "707 eventos clickstream + 22 reviews"],
          ["ENGENHARIA DE CAOS", "21 eventos anômalos isolados ao vivo"]
        ],
        en: [
          ["POSTGRESQL 16 (WAL CDC)", "41 customers • 65 orders (R$ 207,596)"],
          ["MONGODB 7 REPLICA SET", "707 clickstream events + 22 reviews"],
          ["CHAOS ENGINEERING", "21 anomalous events isolated live"]
        ]
      },
      codeNodes: [
        {
          node: "01 • Docker WAL + ReplicaSet (docker-compose.yml)",
          file: "docker-compose.yml",
          code: `postgres:\n  image: postgres:16-alpine\n  command: ["postgres", "-c", "wal_level=logical", "-c", "max_wal_senders=10"]\n\nmongo:\n  image: mongo:7.0\n  command: ["mongod", "--replSet", "rs0", "--bind_ip_all"]`
        },
        {
          node: "02 • Observabilidade Poliglota (/stats/oltp)",
          file: "services/api/app/routers/observability.py",
          code: `@router.get("/stats/oltp")\nasync def get_oltp_stats(pg: AsyncSession = Depends(get_pg), mongo = Depends(get_mongo)):\n    pg_counts = await fetch_relational_totals(pg)\n    clickstream_total = await mongo.clickstream_events.count_documents({})\n    chaos_total = await mongo.clickstream_events.count_documents({"_chaos_injected": True})\n    return {\n        "postgresql": pg_counts,\n        "mongodb": {\n            "clickstream_events_total": clickstream_total,\n            "clickstream_chaos_events": chaos_total,\n        },\n    }`
        },
        {
          node: "03 • Simulador de Tráfego & Caos (chaos.py)",
          file: "services/simulator/chaos.py",
          code: `CHAOS_MODES = [\n    "invalid_event_type_enum",\n    "corrupted_timestamp_format",\n    "missing_required_fields",\n    "negative_price_payload",\n]\n# Injeta 8% de anomalias controladas para validar Quality Gate & DLQ`
        }
      ]
    },
    {
      key: "aws_localstack",
      xray: "aws",
      type: "terminal",
      posterSrc: "assets/demos/aws-localstack-live.png",
      repo: "https://github.com/tharcylojose/pipeline-aws-local",
      endpoint: "docker://localstack:4566 • AWS S3 (raw/processed) + AWS DynamoDB + Boto3",
      terminalScript: [
        { kind: "cmd", text: "docker compose up -d && python python/criar_infra.py" },
        { kind: "ok", text: "[OK] Container pipeline-aws-local-localstack-1  Started (0.0.0.0:4566->4566/tcp)" },
        { kind: "out", text: "Bucket S3 'dados-brutos' criado  |  Bucket S3 'dados-tratados' criado  |  Tabela DynamoDB 'resumo_arquivos' pronta." },
        { kind: "cmd", text: "python python/gerar_dados_sujos.py && python python/tratar_dados.py" },
        { kind: "out", text: "Upload S3 -> s3://dados-brutos/clientes_lote_01.csv (50 linhas com nulos, espacos e salarios invalidos)" },
        { kind: "info", text: "Executando limpeza Pandas (strip, lower, imputacao pela mediana=48, filtro salario > 0)..." },
        { kind: "ok", text: "[OK] Upload S3 -> s3://dados-tratados/clientes_lote_01.csv (50 -> 14 linhas validas | 36 descartadas)" },
        { kind: "ok", text: "[OK] Metadados de linhagem gravados no AWS DynamoDB (tabela 'resumo_arquivos')." },
        { kind: "cmd", text: "python python/consultar_resultado.py" },
        { kind: "head", text: "nome                      idade  email                               cidade            salario" },
        { kind: "out", text: "Bruno Sales                  62  joao-guilhermesiqueira@example.org  Nao informado    14693.55" },
        { kind: "out", text: "Renan Brito                  48  xpastor@example.org                 Nao informado    13861.09" },
        { kind: "out", text: "Pedro Miguel Ramos           41  isabellycasa-grande@example.net     Santos da Prata  12677.85" },
        { kind: "out", text: "Elisa Borges                 48  da-pazmaria-luisa@example.org       Nao informado    12039.83" }
      ],
      kpis: {
        pt: [
          ["INGESTÃO BUCKET S3 RAW", "clientes_lote_01.csv (50 linhas)"],
          ["LIMPEZA PANDAS → S3 CLEAN", "14 linhas válidas • 36 filtradas"],
          ["AUDITORIA AWS DYNAMODB", "Linhagem gravada via SDK Boto3"]
        ],
        en: [
          ["S3 RAW BUCKET INGESTION", "clientes_lote_01.csv (50 rows)"],
          ["PANDAS CLEAN → S3 PROCESSED", "14 valid rows • 36 filtered"],
          ["AWS DYNAMODB LINEAGE", "Audit metadata saved via Boto3"]
        ]
      },
      codeNodes: [
        {
          node: "01 • Cliente AWS LocalStack (aws_local.py)",
          file: "python/aws_local.py",
          code: `import boto3\n\nENDPOINT = "http://localhost:4566"\nCREDENCIAIS = {"aws_access_key_id": "test", "aws_secret_access_key": "test", "region_name": "us-east-1"}\n\ndef get_s3_client():\n    return boto3.client("s3", endpoint_url=ENDPOINT, **CREDENCIAIS)\n\ndef get_dynamodb_resource():\n    return boto3.resource("dynamodb", endpoint_url=ENDPOINT, **CREDENCIAIS)`
        },
        {
          node: "02 • Transformação Pandas (tratar_dados.py)",
          file: "python/tratar_dados.py",
          code: `def tratar_dataframe(df):\n    linhas_antes = len(df)\n    df["nome"] = df["nome"].str.strip()\n    df["email"] = df["email"].str.lower().str.strip()\n    df["cidade"] = df["cidade"].replace(r"^\\s*$", None, regex=True).fillna("Não informado")\n    df["idade"] = df["idade"].fillna(df["idade"].median()).astype(int)\n    df.loc[df["salario"] < 0, "salario"] = None\n    df = df.dropna(subset=["salario"])\n    return df, linhas_antes, len(df), linhas_antes - len(df)`
        },
        {
          node: "03 • Auditoria NoSQL DynamoDB (tratar_dados.py)",
          file: "python/tratar_dados.py",
          code: `def gravar_resumo_dynamodb(nome_arquivo, antes, depois, removidas):\n    tabela = get_dynamodb_resource().Table("resumo_arquivos")\n    tabela.put_item(Item={\n        "nome_arquivo": nome_arquivo,\n        "linhas_antes": antes,\n        "linhas_depois": depois,\n        "linhas_removidas": removidas,\n        "processado_em": datetime.now(timezone.utc).isoformat(),\n    })`
        }
      ]
    },
    {
      key: "onboarding_polyglot",
      xray: "polyglot",
      type: "terminal",
      posterSrc: "assets/demos/onboarding-polyglot-live.png",
      repo: "https://github.com/tharcylojose/onboarding-sql-nosql",
      endpoint: "docker://onboarding_postgres:5432 + onboarding_mongo:27017 • Python + Pandas",
      terminalScript: [
        { kind: "cmd", text: "docker compose up -d && python python/conexoes.py" },
        { kind: "ok", text: "[OK] PostgreSQL 16 (:5432) conectado  |  [OK] MongoDB 7 (:27017) colecao: ['onboarding_checklist']" },
        { kind: "cmd", text: "python python/seed_dados.py && python python/integracao.py" },
        { kind: "info", text: "Cruzando registros relacionais (SQL) com checklists dinamicos por cargo (MongoDB BSON)..." },
        { kind: "ok", text: "[OK] 40 colaboradores integrados via funcionario_id | 4 promovidos para status='ativo' (100% checklist)" },
        { kind: "ok", text: "[OK] Trilha transacional gravada em historico_status (PostgreSQL ACID)." },
        { kind: "cmd", text: "python python/relatorio.py" },
        { kind: "head", text: "id  nome                     departamento      cargo                  status         dias  checklist" },
        { kind: "ok", text: " 9  Luiz Otavio Vasconcelos  Financeiro        Estagiario de TI       ativo            14     100.0%" },
        { kind: "ok", text: "13  Erick Azevedo            Tecnologia        Analista de RH         ativo            18     100.0%" },
        { kind: "out", text: "31  Pedro Mendes             Recursos Humanos  Desenvolvedor Backend  em_onboarding    16      40.0%" },
        { kind: "out", text: "33  Lunna Teixeira           Tecnologia        Estagiario de TI       em_onboarding    13      66.7%" },
        { kind: "ok", text: "35  Lais Rios                Tecnologia        Analista de RH         ativo            12     100.0%" }
      ],
      kpis: {
        pt: [
          ["PERSISTÊNCIA POLIGLOTA", "40 colaboradores SQL ↔ MongoDB"],
          ["TRANSIÇÃO ACID AUTOMÁTICA", "4 promovidos p/ 'ativo' (100% checklist)"],
          ["OBSERVABILIDADE PANDAS", "Cálculo de % concluído e SLA >15 dias"]
        ],
        en: [
          ["POLYGLOT PERSISTENCE", "40 employees joined SQL ↔ MongoDB"],
          ["AUTOMATED ACID PROMOTION", "4 promoted to 'active' (100% checklist)"],
          ["PANDAS ANALYTICS", "Completion % and >15d SLA tracking"]
        ]
      },
      codeNodes: [
        {
          node: "01 • Join Relacional PostgreSQL (integracao.py)",
          file: "python/integracao.py",
          code: `cur.execute('''\n    SELECT f.id, f.nome, f.email, f.data_admissao, f.status,\n           d.nome AS departamento, c.nome AS cargo\n    FROM funcionarios f\n    JOIN departamentos d ON f.departamento_id = d.id\n    JOIN cargos c ON f.cargo_id = c.id\n    ORDER BY f.id\n''')`
        },
        {
          node: "02 • Documento Flexível MongoDB (integracao.py)",
          file: "python/integracao.py",
          code: `def buscar_checklist_mongo(funcionario_id):\n    db = get_mongo_database()\n    return db["onboarding_checklist"].find_one(\n        {"funcionario_id": funcionario_id},\n        {"_id": 0}\n    )`
        },
        {
          node: "03 • Regra de Negócio + Auditoria ACID (integracao.py)",
          file: "python/integracao.py",
          code: `if checklist and all(item["concluido"] for item in checklist):\n    if func["status"] != "ativo":\n        cur.execute("UPDATE funcionarios SET status = 'ativo' WHERE id = %s", (func["id"],))\n        cur.execute(\n            "INSERT INTO historico_status (funcionario_id, status_anterior, status_novo) VALUES (%s, %s, 'ativo')",\n            (func["id"], func["status"]),\n        )\nconn.commit()`
        }
      ]
    }
  ];

  /* ---------------------------------------------------------
     2. SHOWCASE CONTROLLER (MODES: MEDIA | SIMULATOR | CODE)
     --------------------------------------------------------- */
  let currentTabIdx = 0;
  let currentMode = "media"; // "media" | "sim" | "code"
  let currentCodeIdx = 0;

  // Terminal animation timers
  let termTimer = null;
  let termPaused = false;
  let termSpeed = 1;

  // Interactive simulator state
  let simAutoTimer = null;
  const simState = {
    totalOrders: 2922,
    totalRevenue: 1220474.14,
    kafkaBuffer: 0,
    dagRuns: 26,
    cats: {
      Roupas: 257920,
      Esportes: 251480,
      Casa: 246110,
      Eletronicos: 239842,
      Livros: 225120
    },
    recentEvents: [
      `{"pedido_id":"9943b9d3","cliente":"Emanuella Siqueira","categoria":"Casa","valor":219.20}`,
      `{"pedido_id":"22eb93ea","cliente":"Nathan Jesus","categoria":"Livros","valor":548.40}`,
      `{"pedido_id":"e609248e","cliente":"João Gabriel","categoria":"Roupas","valor":167.98}`
    ],
    lhCustomers: 41,
    lhOrders: 65,
    lhRevenue: 207596.57,
    lhClicks: 707,
    lhChaos: 21,
    lhLastJson: null
  };

  const stageEl = document.getElementById("live-stage-container");
  const endpointEl = document.getElementById("live-endpoint-url");
  const kpisBarEl = document.getElementById("live-kpis-bar");
  const openXrayBtn = document.getElementById("live-open-xray");
  const repoLinkEl = document.getElementById("live-repo-link");
  const tabBtns = document.querySelectorAll(".live-tab");
  const modeBtns = document.querySelectorAll(".live-mode-btn");

  function stopTimers() {
    if (termTimer) {
      clearTimeout(termTimer);
      termTimer = null;
    }
    if (simAutoTimer) {
      clearInterval(simAutoTimer);
      simAutoTimer = null;
    }
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderKpis(proj) {
    if (!kpisBarEl) return;
    const list = proj.kpis[getLang()] || proj.kpis.pt;
    kpisBarEl.innerHTML = list
      .map(([lbl, val]) => `<div class="live-kpi-chip"><span>${lbl}</span><strong>${val}</strong></div>`)
      .join("");
  }

  /* ---- MODE A: VIDEO OR ANIMATED TERMINAL ---- */
  function renderMediaStage(proj) {
    const pt = getLang() === "pt";
    if (proj.type === "video") {
      stageEl.innerHTML = `
        <div class="live-video-wrap">
          <div class="video-floating-badge">
            <span class="live-dot-mini"></span>
            <span>${pt ? "VÍDEO REAL GRAVADO EM DOCKER (30 FPS)" : "REAL DOCKER RECORDING (30 FPS)"}</span>
          </div>
          <video
            class="live-demo-video"
            src="${proj.videoSrc}"
            poster="${proj.posterSrc}"
            autoplay
            loop
            muted
            playsinline
            controls
          ></video>
        </div>
      `;
      const vid = stageEl.querySelector("video");
      if (vid) {
        vid.play().catch(() => {});
      }
      return;
    }

    // Animated asciinema-style terminal for CLI Docker projects!
    termPaused = false;
    stageEl.innerHTML = `
      <div class="asciinema-player">
        <div class="asciinema-toolbar">
          <span class="asciinema-tag">● ${pt ? "TERMINAL REPLAY AO VIVO (DOCKER CLI)" : "LIVE DOCKER CLI TERMINAL REPLAY"}</span>
          <div class="asciinema-controls">
            <button type="button" class="term-ctrl-btn" id="term-play-btn">⏸ ${pt ? "Pausar" : "Pause"}</button>
            <button type="button" class="term-ctrl-btn" id="term-speed-btn">${termSpeed}x</button>
            <button type="button" class="term-ctrl-btn" id="term-replay-btn">↺ Replay</button>
          </div>
        </div>
        <div class="asciinema-screen" id="asciinema-screen"></div>
      </div>
    `;

    const screen = document.getElementById("asciinema-screen");
    const playBtn = document.getElementById("term-play-btn");
    const speedBtn = document.getElementById("term-speed-btn");
    const replayBtn = document.getElementById("term-replay-btn");

    let lineIdx = 0;
    let charIdx = 0;
    let currentLineEl = null;

    function stepTerminal() {
      if (termPaused || !screen) return;
      if (lineIdx >= proj.terminalScript.length) {
        // Loop softly after 4.5s
        termTimer = setTimeout(() => {
          if (!screen) return;
          screen.innerHTML = "";
          lineIdx = 0;
          charIdx = 0;
          currentLineEl = null;
          stepTerminal();
        }, 4500 / termSpeed);
        return;
      }

      const item = proj.terminalScript[lineIdx];
      if (item.kind === "cmd") {
        if (!currentLineEl) {
          currentLineEl = document.createElement("div");
          currentLineEl.className = "term-line term-cmd";
          currentLineEl.innerHTML = `<span class="term-ps">PS docker&gt;</span> <span class="term-typed"></span><span class="term-cursor">▋</span>`;
          screen.appendChild(currentLineEl);
        }
        const typedSpan = currentLineEl.querySelector(".term-typed");
        if (charIdx < item.text.length) {
          typedSpan.textContent += item.text[charIdx];
          charIdx++;
          screen.scrollTop = screen.scrollHeight;
          termTimer = setTimeout(stepTerminal, 24 / termSpeed);
        } else {
          const cur = currentLineEl.querySelector(".term-cursor");
          if (cur) cur.remove();
          currentLineEl = null;
          charIdx = 0;
          lineIdx++;
          termTimer = setTimeout(stepTerminal, 260 / termSpeed);
        }
      } else {
        const div = document.createElement("div");
        div.className = `term-line term-${item.kind}`;
        div.textContent = item.text;
        screen.appendChild(div);
        screen.scrollTop = screen.scrollHeight;
        lineIdx++;
        termTimer = setTimeout(stepTerminal, 210 / termSpeed);
      }
    }

    playBtn.addEventListener("click", () => {
      termPaused = !termPaused;
      playBtn.textContent = termPaused ? (pt ? "▶ Continuar" : "▶ Resume") : (pt ? "⏸ Pausar" : "⏸ Pause");
      if (!termPaused) stepTerminal();
    });

    speedBtn.addEventListener("click", () => {
      termSpeed = termSpeed === 1 ? 2 : 1;
      speedBtn.textContent = `${termSpeed}x`;
    });

    replayBtn.addEventListener("click", () => {
      clearTimeout(termTimer);
      screen.innerHTML = "";
      lineIdx = 0;
      charIdx = 0;
      currentLineEl = null;
      termPaused = false;
      playBtn.textContent = pt ? "⏸ Pausar" : "⏸ Pause";
      stepTerminal();
    });

    stepTerminal();
  }

  /* ---- MODE B: INTERACTIVE LIVE MINI-APP SIMULATOR ---- */
  function renderSimulatorStage(proj) {
    const pt = getLang() === "pt";

    if (proj.key === "lakehouse_api") {
      const renderSwaggerJson = () => {
        const payload = simState.lhLastJson || {
          status: "200 OK (FastAPI Uvicorn Async)",
          postgresql_wal: {
            clientes: simState.lhCustomers,
            pedidos: simState.lhOrders,
            receita_acumulada_brl: Number(simState.lhRevenue.toFixed(2))
          },
          mongodb_rs0: {
            clickstream_events_total: simState.lhClicks,
            clickstream_chaos_events: simState.lhChaos
          }
        };
        const pre = document.getElementById("sim-swagger-json");
        if (pre) pre.textContent = JSON.stringify(payload, null, 2);
      };

      stageEl.innerHTML = `
        <div class="mini-sim-panel">
          <div class="mini-sim-top">
            <div>
              <strong>🏛️ ${pt ? "Mini-Swagger Interativo — E-commerce Polyglot OLTP API" : "Interactive Mini-Swagger — Polyglot OLTP API"}</strong>
              <p>${pt ? "Dispare requisições reais simuladas nos endpoints da camada transacional SQL (WAL) + MongoDB (rs0):" : "Trigger simulated transactions across SQL (WAL) + MongoDB (rs0) endpoints:"}</p>
            </div>
            <div class="mini-sim-btns">
              <button type="button" class="sim-btn sim-btn-post" id="btn-lh-order">POST /orders (+Pedido SQL)</button>
              <button type="button" class="sim-btn sim-btn-warn" id="btn-lh-chaos">POST /events/chaos (+Anomalia)</button>
              <button type="button" class="sim-btn sim-btn-get" id="btn-lh-stats">GET /stats/oltp</button>
            </div>
          </div>
          <div class="mini-sim-grid">
            <div class="mini-sim-metrics">
              <div class="sim-stat"><span>PostgreSQL 16 (pedidos)</span><strong id="lh-m-ord">${simState.lhOrders}</strong></div>
              <div class="sim-stat"><span>Receita Transacional</span><strong id="lh-m-rev">R$ ${simState.lhRevenue.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></div>
              <div class="sim-stat"><span>MongoDB rs0 (clickstream)</span><strong id="lh-m-clk">${simState.lhClicks}</strong></div>
              <div class="sim-stat"><span>Quality Gate (Caos/DLQ)</span><strong id="lh-m-chs" style="color:#fbbf24">${simState.lhChaos} isolados</strong></div>
            </div>
            <pre class="mini-sim-code" id="sim-swagger-json"></pre>
          </div>
        </div>
      `;
      renderSwaggerJson();

      const refreshLhDom = () => {
        document.getElementById("lh-m-ord").textContent = simState.lhOrders;
        document.getElementById("lh-m-rev").textContent = `R$ ${simState.lhRevenue.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        document.getElementById("lh-m-clk").textContent = simState.lhClicks;
        document.getElementById("lh-m-chs").textContent = `${simState.lhChaos} isolados`;
        renderSwaggerJson();
      };

      document.getElementById("btn-lh-order").addEventListener("click", () => {
        const val = +(Math.random() * 950 + 85).toFixed(2);
        simState.lhOrders += 1;
        simState.lhClicks += 4;
        simState.lhRevenue += val;
        if (Math.random() > 0.6) simState.lhCustomers += 1;
        simState.lhLastJson = {
          endpoint: "POST /orders → 201 Created (9.4ms)",
          wal_lsn: `0/${Math.floor(Math.random() * 8999999 + 1000000).toString(16).toUpperCase()}`,
          order_total_brl: val,
          mongodb_clickstream_synced: "+4 events"
        };
        refreshLhDom();
      });

      document.getElementById("btn-lh-chaos").addEventListener("click", () => {
        const modes = ["invalid_event_type_enum", "corrupted_timestamp_format", "missing_required_fields"];
        const chosen = modes[Math.floor(Math.random() * modes.length)];
        simState.lhChaos += 1;
        simState.lhClicks += 1;
        simState.lhLastJson = {
          endpoint: "POST /events/clickstream → 202 Accepted (Flagged)",
          chaos_anomaly: chosen,
          quality_gate_action: "TAGGED_FOR_BRONZE_DLQ",
          total_chaos_isolated: simState.lhChaos
        };
        refreshLhDom();
      });

      document.getElementById("btn-lh-stats").addEventListener("click", () => {
        simState.lhLastJson = null;
        refreshLhDom();
      });
      return;
    }

    // Default Interactive Kafka -> PostgreSQL -> Airflow Streaming Simulator
    const names = ["Lucas Ferreira", "Mariana Costa", "Rafael Souza", "Camila Rocha", "Bruno Oliveira", "Julia Santos", "Thiago Alves"];
    const cats = ["Roupas", "Esportes", "Casa", "Eletronicos", "Livros"];

    stageEl.innerHTML = `
      <div class="mini-sim-panel">
        <div class="mini-sim-top">
          <div>
            <strong>⚡ ${pt ? "Simulador Ao Vivo: Apache Kafka → PostgreSQL 16 → Airflow DAG" : "Live Simulator: Apache Kafka → PostgreSQL 16 → Airflow DAG"}</strong>
            <p>${pt ? "Publique eventos no tópico 'pedidos' (eles também entram no Console SQL WebAssembly abaixo!) e dispare a DAG:" : "Publish events to topic 'pedidos' (also inserted into the Wasm SQL Console below!) and trigger the Airflow DAG:"}</p>
          </div>
          <div class="mini-sim-btns">
            <button type="button" class="sim-btn sim-btn-post" id="btn-sim-burst">+5 Eventos Kafka</button>
            <button type="button" class="sim-btn sim-btn-auto" id="btn-sim-auto">▶ Auto-Stream: OFF</button>
            <button type="button" class="sim-btn sim-btn-get" id="btn-sim-dag">🔄 Rodar DAG Airflow</button>
          </div>
        </div>
        <div class="mini-sim-grid">
          <div class="sim-bars-box" id="sim-bars-box"></div>
          <div class="sim-stream-box">
            <div class="sim-kpis-inline">
              <span>Pedidos: <strong id="sim-k-ord">${simState.totalOrders}</strong></span>
              <span>Receita: <strong id="sim-k-rev">R$ ${Math.round(simState.totalRevenue).toLocaleString("pt-BR")}</strong></span>
              <span>Buffer DAG: <strong id="sim-k-buf" style="color:#fbbf24">${simState.kafkaBuffer} novos</strong></span>
            </div>
            <pre class="mini-sim-code" id="sim-kafka-feed"></pre>
          </div>
        </div>
      </div>
    `;

    function updateStreamDom() {
      const maxVal = Math.max(...Object.values(simState.cats), 1);
      const barsBox = document.getElementById("sim-bars-box");
      if (barsBox) {
        barsBox.innerHTML = Object.entries(simState.cats)
          .map(([cat, val]) => {
            const pct = Math.max(12, Math.round((val / maxVal) * 100));
            return `
              <div class="sim-cat-row">
                <span class="sim-cat-lbl">${cat}</span>
                <div class="sim-cat-track"><div class="sim-cat-fill" style="width:${pct}%"></div></div>
                <span class="sim-cat-val">R$ ${(val / 1000).toFixed(1)}k</span>
              </div>
            `;
          })
          .join("");
      }
      const oEl = document.getElementById("sim-k-ord");
      const rEl = document.getElementById("sim-k-rev");
      const bEl = document.getElementById("sim-k-buf");
      const fEl = document.getElementById("sim-kafka-feed");
      if (oEl) oEl.textContent = simState.totalOrders.toLocaleString("pt-BR");
      if (rEl) rEl.textContent = `R$ ${Math.round(simState.totalRevenue).toLocaleString("pt-BR")}`;
      if (bEl) bEl.textContent = `${simState.kafkaBuffer} pendentes`;
      if (fEl) fEl.textContent = simState.recentEvents.slice(0, 5).join("\n");
    }

    function pushKafkaEvent() {
      const idHex = Math.random().toString(16).slice(2, 10);
      const cli = names[Math.floor(Math.random() * names.length)];
      const cat = cats[Math.floor(Math.random() * cats.length)];
      const val = +(Math.random() * 740 + 45).toFixed(2);
      const now = new Date().toISOString().slice(0, 19).replace("T", " ");

      simState.totalOrders += 1;
      simState.totalRevenue += val;
      simState.kafkaBuffer += 1;
      simState.cats[cat] = (simState.cats[cat] || 0) + val;
      simState.recentEvents.unshift(
        `[kafka:pedidos] {"pedido_id":"${idHex}","cliente":"${cli}","categoria":"${cat}","valor":${val}}`
      );
      if (simState.recentEvents.length > 8) simState.recentEvents.pop();

      // Also insert live into WebAssembly SQLite if loaded!
      if (wasmDb) {
        try {
          wasmDb.run(
            "INSERT INTO pedidos_raw (id, pedido_id, cliente, categoria, valor, criado_em) VALUES (?, ?, ?, ?, ?, ?)",
            [simState.totalOrders, idHex, cli, cat, val, now]
          );
        } catch (_) {}
      }
    }

    document.getElementById("btn-sim-burst").addEventListener("click", () => {
      for (let i = 0; i < 5; i++) pushKafkaEvent();
      updateStreamDom();
    });

    const autoBtn = document.getElementById("btn-sim-auto");
    autoBtn.addEventListener("click", () => {
      if (simAutoTimer) {
        clearInterval(simAutoTimer);
        simAutoTimer = null;
        autoBtn.textContent = "▶ Auto-Stream: OFF";
        autoBtn.classList.remove("is-streaming");
      } else {
        autoBtn.textContent = "⏸ Auto-Stream: ON";
        autoBtn.classList.add("is-streaming");
        pushKafkaEvent();
        updateStreamDom();
        simAutoTimer = setInterval(() => {
          pushKafkaEvent();
          updateStreamDom();
        }, 900);
      }
    });

    document.getElementById("btn-sim-dag").addEventListener("click", () => {
      simState.dagRuns += 1;
      const flushed = simState.kafkaBuffer;
      simState.kafkaBuffer = 0;
      simState.recentEvents.unshift(
        `[airflow:DAG #${simState.dagRuns}] SUCCESS -> ${flushed} novos pedidos agregados em analytics_vendas_por_categoria`
      );
      updateStreamDom();
    });

    updateStreamDom();
  }

  /* ---- MODE C: CLICKABLE ARCHITECTURE NODE CODE INSPECTOR ---- */
  function renderCodeStage(proj) {
    const pt = getLang() === "pt";
    const nodes = proj.codeNodes || [];
    if (currentCodeIdx >= nodes.length) currentCodeIdx = 0;
    const active = nodes[currentCodeIdx];

    stageEl.innerHTML = `
      <div class="code-inspector-panel">
        <div class="code-node-pills">
          ${nodes
            .map(
              (n, i) =>
                `<button type="button" class="code-node-pill ${i === currentCodeIdx ? "active" : ""}" data-cidx="${i}">${n.node}</button>`
            )
            .join("")}
        </div>
        <div class="code-editor-box">
          <div class="code-editor-head">
            <span>📄 <code>${active.file}</code></span>
            <button type="button" class="term-ctrl-btn" id="copy-real-code-btn">${pt ? "Copiar Código" : "Copy Code"}</button>
          </div>
          <pre class="code-editor-pre"><code>${escapeHtml(active.code)}</code></pre>
        </div>
      </div>
    `;

    stageEl.querySelectorAll(".code-node-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCodeIdx = parseInt(btn.dataset.cidx, 10);
        renderCodeStage(proj);
      });
    });

    const copyBtn = document.getElementById("copy-real-code-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(active.code);
        if (typeof showToast === "function") {
          showToast(pt ? "Código copiado!" : "Code copied!");
        }
      });
    }
  }

  function updateShowcase() {
    if (!stageEl) return;
    stopTimers();
    const proj = SHOWCASE_PROJECTS[currentTabIdx] || SHOWCASE_PROJECTS[0];

    tabBtns.forEach((b, i) => {
      const act = i === currentTabIdx;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", act ? "true" : "false");
    });

    modeBtns.forEach((m) => {
      m.classList.toggle("active", m.dataset.liveMode === currentMode);
    });

    if (endpointEl) endpointEl.textContent = proj.endpoint;
    if (repoLinkEl) repoLinkEl.href = proj.repo;
    if (openXrayBtn) openXrayBtn.dataset.xrayTarget = proj.xray;
    renderKpis(proj);

    if (currentMode === "media") renderMediaStage(proj);
    else if (currentMode === "sim") renderSimulatorStage(proj);
    else renderCodeStage(proj);
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTabIdx = parseInt(btn.dataset.liveIdx, 10);
      currentCodeIdx = 0;
      updateShowcase();
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMode = btn.dataset.liveMode;
      updateShowcase();
    });
  });

  if (openXrayBtn) {
    openXrayBtn.addEventListener("click", () => {
      if (typeof openXrayModal === "function") {
        openXrayModal(openXrayBtn.dataset.xrayTarget || "ecommerce");
      }
    });
  }

  // Expose language refresh hook
  window.refreshLiveShowcaseLang = () => updateShowcase();
  updateShowcase();

  /* ---------------------------------------------------------
     3. REAL IN-BROWSER SQLITE WEBASSEMBLY ENGINE (sql.js)
     --------------------------------------------------------- */
  const SQL_PRESETS = [
    {
      label: { pt: "📦 Receita por Categoria (Kafka)", en: "📦 Revenue by Category (Kafka)" },
      sql: `SELECT categoria,\n       COUNT(*) AS pedidos_amostra,\n       ROUND(SUM(valor), 2) AS receita_brl,\n       ROUND(AVG(valor), 2) AS ticket_medio\nFROM pedidos_raw\nGROUP BY categoria\nORDER BY receita_brl DESC;`
    },
    {
      label: { pt: "🗄️ SLA Onboarding (SQL + Mongo)", en: "🗄️ Onboarding SLA (SQL + Mongo)" },
      sql: `SELECT nome, departamento, cargo, status,\n       dias_desde_admissao AS dias,\n       checklist_concluido_pct AS checklist_pct\nFROM onboarding_funcionarios\nORDER BY checklist_concluido_pct DESC, dias DESC\nLIMIT 8;`
    },
    {
      label: { pt: "🛡️ Quality Gate & Caos (Lakehouse)", en: "🛡️ Chaos Quality Gate (Lakehouse)" },
      sql: `SELECT quality_gate,\n       COUNT(*) AS total_eventos,\n       SUM(is_chaos_anomaly) AS anomalias_caos\nFROM lakehouse_clickstream\nGROUP BY quality_gate;`
    },
    {
      label: { pt: "☁️ Ranking Salários Limpos (AWS S3)", en: "☁️ Clean Salaries Rank (AWS S3)" },
      sql: `SELECT nome, cidade, idade, salario,\n       RANK() OVER (ORDER BY salario DESC) AS ranking\nFROM clientes_s3_tratados\nLIMIT 7;`
    },
    {
      label: { pt: "⚡ Últimos Pedidos Reais (Docker)", en: "⚡ Latest Real Orders (Docker)" },
      sql: `SELECT id, pedido_id, cliente, categoria, valor, criado_em\nFROM pedidos_raw\nORDER BY id DESC\nLIMIT 8;`
    }
  ];

  let wasmDb = null;
  const sqlEditor = document.getElementById("wasm-sql-input");
  const sqlRunBtn = document.getElementById("wasm-sql-run");
  const sqlPresetsWrap = document.getElementById("wasm-sql-presets");
  const sqlStatusBadge = document.getElementById("wasm-sql-status");
  const sqlResultWrap = document.getElementById("wasm-sql-result");
  const sqlChartWrap = document.getElementById("wasm-sql-chart");

  function renderPresetButtons(activeIdx = 0) {
    if (!sqlPresetsWrap) return;
    const lang = getLang();
    sqlPresetsWrap.innerHTML = SQL_PRESETS.map(
      (p, idx) =>
        `<button type="button" class="sql-preset-pill ${idx === activeIdx ? "active" : ""}" data-pidx="${idx}">${p.label[lang] || p.label.pt}</button>`
    ).join("");

    sqlPresetsWrap.querySelectorAll(".sql-preset-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.pidx, 10);
        sqlPresetsWrap.querySelectorAll(".sql-preset-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (sqlEditor) sqlEditor.value = SQL_PRESETS[idx].sql;
        executeWasmSql();
      });
    });
  }

  function executeWasmSql() {
    if (!wasmDb || !sqlEditor || !sqlResultWrap) return;
    const query = sqlEditor.value.trim();
    if (!query) return;

    const t0 = performance.now();
    try {
      const res = wasmDb.exec(query);
      const dt = (performance.now() - t0).toFixed(2);

      if (!res || res.length === 0) {
        sqlStatusBadge.textContent = `✔ SQLite 3.46 Wasm • 0 rows (${dt} ms)`;
        sqlStatusBadge.className = "pane-pill pill-ok";
        sqlResultWrap.innerHTML = `<div class="sql-empty">Query executada com sucesso (${dt} ms). Nenhuma linha retornada.</div>`;
        if (sqlChartWrap) sqlChartWrap.innerHTML = "";
        return;
      }

      const { columns, values } = res[0];
      sqlStatusBadge.textContent = `✔ SQLite Wasm • ${values.length} linhas em ${dt} ms`;
      sqlStatusBadge.className = "pane-pill pill-ok";

      // Auto-detect chartable result (1 text col + 1 numeric col, <= 10 rows)
      if (sqlChartWrap) {
        const numColIdx = columns.findIndex((_, ci) => ci > 0 && typeof values[0][ci] === "number");
        if (numColIdx > 0 && values.length >= 2 && values.length <= 10) {
          const maxNum = Math.max(...values.map((r) => Math.abs(Number(r[numColIdx]) || 0)), 1);
          sqlChartWrap.innerHTML = `
            <div class="sql-auto-chart">
              ${values
                .map((r) => {
                  const lbl = escapeHtml(r[0]);
                  const num = Number(r[numColIdx]) || 0;
                  const w = Math.max(8, Math.round((Math.abs(num) / maxNum) * 100));
                  return `
                    <div class="sql-bar-row">
                      <span class="sql-bar-lbl">${lbl}</span>
                      <div class="sql-bar-track"><div class="sql-bar-fill" style="width:${w}%"></div></div>
                      <span class="sql-bar-val">${num.toLocaleString("pt-BR")}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `;
        } else {
          sqlChartWrap.innerHTML = "";
        }
      }

      const ths = columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
      const trs = values
        .slice(0, 50)
        .map(
          (row) =>
            `<tr>${row
              .map((v) =>
                typeof v === "number"
                  ? `<td class="num-col">${Number.isInteger(v) ? v : v.toFixed(2)}</td>`
                  : `<td>${v === null ? '<span class="null-val">NULL</span>' : escapeHtml(v)}</td>`
              )
              .join("")}</tr>`
        )
        .join("");

      sqlResultWrap.innerHTML = `
        <div class="sql-table-scroll">
          <table class="etl-table">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      `;
    } catch (err) {
      sqlStatusBadge.textContent = "✖ Erro de Sintaxe SQL";
      sqlStatusBadge.className = "pane-pill pill-warn";
      if (sqlChartWrap) sqlChartWrap.innerHTML = "";
      sqlResultWrap.innerHTML = `<div class="sql-error-box">${escapeHtml(err.message)}</div>`;
    }
  }

  async function bootWasmSql() {
    if (!sqlEditor || typeof initSqlJs === "undefined") return;
    renderPresetButtons(0);
    sqlEditor.value = SQL_PRESETS[0].sql;

    try {
      const SQL = await initSqlJs({
        locateFile: (file) => `assets/vendor/${file}`
      });
      const resp = await fetch("assets/demos/portfolio_warehouse.sqlite");
      const buf = await resp.arrayBuffer();
      wasmDb = new SQL.Database(new Uint8Array(buf));
      executeWasmSql();
    } catch (e) {
      if (sqlStatusBadge) sqlStatusBadge.textContent = "SQL Engine Offline";
    }
  }

  if (sqlRunBtn) sqlRunBtn.addEventListener("click", executeWasmSql);
  if (sqlEditor) {
    sqlEditor.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        executeWasmSql();
      }
    });
  }

  document.querySelectorAll(".schema-table-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const tbl = pill.dataset.table;
      if (sqlEditor && tbl) {
        sqlEditor.value = `SELECT * FROM ${tbl} LIMIT 10;`;
        if (sqlPresetsWrap) {
          sqlPresetsWrap.querySelectorAll(".sql-preset-pill").forEach((b) => b.classList.remove("active"));
        }
        executeWasmSql();
      }
    });
  });

  // Lab switcher between WebAssembly SQL Console & ETL Pipeline Simulator
  const labTabBtns = document.querySelectorAll(".lab-switch-btn");
  const sqlPane = document.getElementById("lab-pane-sql");
  const etlPane = document.getElementById("lab-pane-etl");

  labTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.labTab;
      labTabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (sqlPane && etlPane) {
        sqlPane.classList.toggle("hidden", target !== "sql");
        etlPane.classList.toggle("hidden", target !== "etl");
      }
    });
  });

  bootWasmSql();
})();
