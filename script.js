document.body.classList.add("js-ready");

/* =========================================================
   0. BILINGUAL DICTIONARY (PT | EN INSTANT SWITCH)
   ========================================================= */
let currentLang = "pt";

const I18N = {
  pt: {
    "nav.about": "Sobre",
    "nav.live": "Rodando na Prática",
    "nav.playground": "Playground ETL",
    "nav.projects": "Projetos",
    "live.eyebrow": "// EXECUÇÃO REAL EM CONTAINERS DOCKER",
    "live.title": "Projetos Rodando na Prática",
    "live.subtitle": "Capturas e métricas reais extraídas dos pipelines em execução (Kafka, Airflow, FastAPI, PostgreSQL 16, MongoDB 7 e LocalStack AWS).",
    "live.t0": "📊 Streamlit + Kafka (2.082 pedidos)",
    "live.t1": "⚙️ Apache Airflow DAG (25+ runs)",
    "live.t2": "🏛️ FastAPI Lakehouse OLTP (200 OK)",
    "live.t3": "☁️ AWS LocalStack (S3 + DynamoDB)",
    "live.t4": "🗄️ SQL + MongoDB (Poliglota)",
    "live.inspectBtn": "Raio-X Completo",
    "live.zoomBtn": "Tela Cheia",
    "proj.liveBadge": "Rodando • PG16 + Mongo rs0 + FastAPI",
    "proj.liveBadgeEcom": "Rodando • 2.082 Pedidos + 25 DAG Runs",
    "proj.liveBadgeAws": "Rodando • S3 Raw/Processed + DynamoDB",
    "proj.liveBadgeOnb": "Rodando • 40 Registros SQL ↔ MongoDB",
    "etl.eyebrow": "// SIMULADOR PRÁTICO DE DADOS",
    "etl.title": "Playground Interativo: Pipeline ETL em Ação",
    "etl.runBtn": "Executar Pipeline ETL",
    "etl.resetBtn": "↺ Resetar Bruto",
    "etl.s1": "1. Ingestão Raw JSON",
    "etl.s2": "2. Dedup & Filtro de Nulos (Pandas)",
    "etl.s3": "3. Tipagem & Carga Analítica (SQL / Parquet)",
    "etl.rawBadge": "4 eventos (sujos)",
    "etl.waitBadge": "Aguardando execução...",
    "etl.doneBadge": "2 linhas limpas • 11ms",
    "etl.prompt": "Clique em \"Executar Pipeline ETL\" para limpar duplicatas, remover valores nulos, padronizar strings/moeda e carregar na tabela analítica.",
    "etl.summary": "✔ 4 lidos → 1 duplicata removida (ORD-901) • 1 nulo enviado para DLQ (ORD-902) → 2 registros limpos gravados em 11ms",
    "proj.p0Tag": "Data Lakehouse & CDC",
    "proj.p0Title": "E-commerce Data Lakehouse & CDC Platform",
    "proj.p0Desc": "Plataforma fim-a-fim de Engenharia de Dados com fundação <strong>OLTP Poliglota</strong> (<strong>PostgreSQL 16 + MongoDB 7 Replica Set</strong>), API assíncrona em <strong>FastAPI</strong> e simulador contínuo com modo caos, arquitetada para <strong>CDC (Debezium + Kafka KRaft)</strong>, <strong>MinIO Parquet</strong>, <strong>DuckDB/dbt (SCD2)</strong> e <strong>Airflow</strong>.",
    "nav.stack": "Stack",
    "nav.edu": "Formação",
    "nav.contact": "Contato",
    "nav.cmd": "Comandos",
    "nav.cv": "Currículo PDF",
    "hero.status": "Disponível para Estágio & Júnior • Recife, PE / Híbrido / Remoto",
    "hero.lead":
      'Graduando em <strong>Análise e Desenvolvimento de Sistemas na CESAR School</strong>. Construo pipelines de dados <em>end-to-end</em>, fluxos ETL e aplicações back-end unindo <strong>Python, Java e SQL</strong> a ferramentas modernas como <strong>Apache Kafka, Airflow, Docker e AWS (LocalStack)</strong>.',
    "hero.ctaPrimary": "Explorar Projetos",
    "hero.ctaSecondary": "Baixar Currículo (ATS)",
    "about.eyebrow": "// QUEM SOU EU",
    "about.photoRole": "Engenharia de Dados",
    "about.heading": "Engenharia de Dados na prática: da ingestão em streaming ao dado pronto para análise",
    "about.bio":
      'Sou estudante de <strong>Análise e Desenvolvimento de Sistemas na CESAR School</strong>, em Recife, inserido no ecossistema do <strong>Porto Digital</strong>, com foco principal em <strong>Engenharia de Dados</strong>. Projeto e desenvolvo pipelines de dados <em>end-to-end</em> para ingestão de eventos, processamento <strong>ETL/ELT</strong> e orquestração automatizada utilizando <strong>Python, SQL, Apache Kafka, Apache Airflow e Pandas</strong>, integrando arquiteturas relacionais e NoSQL (<strong>PostgreSQL, MongoDB, AWS S3 e DynamoDB</strong>) em containers <strong>Docker</strong> — aliado a uma base sólida de back-end em <strong>Java</strong>.',
    "about.stat1": "Projetos Práticos",
    "about.stat2": "Tecnologias na Stack",
    "about.stat3": "Bancos SQL & NoSQL",
    "about.stat4": "Certificações MongoDB",
    "about.card1Title": "Pipelines de Dados End-to-End",
    "about.card1Desc":
      "Implementação prática de ingestão de eventos, fluxos ETL, mensageria e orquestração automatizada com Apache Kafka, Airflow, Pandas e Boto3.",
    "about.card2Title": "Back-end & Persistência Poliglota",
    "about.card2Desc":
      "Desenvolvimento em Java (POO) e Python integrando modelagem relacional (PostgreSQL) e bancos orientados a documentos/chave-valor (MongoDB e DynamoDB).",
    "about.card3Title": "Ecossistema CESAR School & Porto Digital",
    "about.card3Desc":
      "Vivência acadêmica conectada a desafios reais de inovação urbana e tecnologia em Recife, trabalhando em squad da descoberta ao pitch final.",
    "proj.eyebrow": "// PORTFÓLIO DE ENGENHARIA",
    "proj.title": "Projetos Técnicos & Inovação",
    "proj.fAll": "Todos (5)",
    "proj.fData": "Engenharia de Dados",
    "proj.fBack": "Back-end & NoSQL",
    "proj.fInov": "Inovação & Produto",
    "proj.p1Tag": "Streaming & Orquestração",
    "proj.p1Title": "Pipeline de Pedidos de E-commerce",
    "proj.p1Desc":
      'Pipeline de dados <em>end-to-end</em> para ingestão de eventos de pedidos com <strong>Apache Kafka</strong>, orquestração automatizada no <strong>Apache Airflow</strong>, persistência estruturada em <strong>PostgreSQL</strong> e visualização analítica em <strong>Streamlit</strong>, totalmente isolado em containers <strong>Docker</strong>.',
    "proj.p2Tag": "Cloud ETL & Serverless",
    "proj.p2Title": "Pipeline de Dados com LocalStack (Estilo AWS)",
    "proj.p2Desc":
      'Pipeline de extração, limpeza e transformação de dados (<strong>ETL</strong>) em <strong>Python</strong> com <strong>Pandas</strong>, integrando via <strong>Boto3</strong> serviços de nuvem simulados no <strong>LocalStack</strong> para automatizar ingestão em <strong>AWS S3</strong> e persistência NoSQL em <strong>AWS DynamoDB</strong>.',
    "proj.p3Tag": "Persistência Poliglota",
    "proj.p3Title": "Sistema de Onboarding Híbrido",
    "proj.p3Desc":
      'Aplicação back-end em <strong>Python</strong> projetada com persistência poliglota, combinando integridade transacional em <strong>PostgreSQL</strong> para dados cadastrais estruturados e flexibilidade documental em <strong>MongoDB</strong> para etapas dinâmicas de <em>onboarding</em>.',
    "proj.p4Tag": "Desafio Porto Digital",
    "proj.p4Title": 'Falaê Recife — Programa "Resolve esse B.O"',
    "proj.p4Desc":
      'Desenvolvimento colaborativo em <em>squad</em> de uma plataforma <strong>SaaS B2G</strong> voltada à inteligência operacional urbana para gestões públicas, durante desafio intensivo de 30 dias promovido pelo <strong>Porto Digital</strong> junto à <strong>CESAR School</strong>.',
    "proj.xrayBtn": "Ver Rodando & Arquitetura",
    "proj.repoBtn": "GitHub",
    "stack.eyebrow": "// ARSENAL TÉCNICO",
    "stack.title": "Stack Organizada por Camada",
    "stack.c1": "Programação & Consulta",
    "stack.c2": "Streaming, ETL & Orquestração",
    "stack.c3": "Relacional & Não Relacional",
    "stack.c4": "Infraestrutura & Versionamento",
    "edu.eyebrow": "// EDUCAÇÃO & IDIOMAS",
    "edu.title": "Formação Acadêmica",
    "edu.period": "2026 – Dez/2028 (Previsão) • Recife, PE",
    "edu.degree": "Análise e Desenvolvimento de Sistemas (ADS)",
    "edu.org": "CESAR School — Curso Superior de Tecnologia (CST)",
    "edu.desc":
      "Formação prática integrada ao ecossistema de inovação do Porto Digital, com foco em Desenvolvimento de Software, Programação Orientada a Objetos, Estruturas de Dados, Bancos de Dados e Engenharia de Software.",
    "edu.langPt": "Português",
    "edu.langPtLvl": "Nativo",
    "edu.langEn": "Inglês",
    "edu.langEnLvl": "Básico a Intermediário (Leitura técnica de documentações)",
    "cert.eyebrow": "// CREDENCIAIS VERIFICÁVEIS",
    "cert.title": "Licenças & Certificados",
    "cert.c1Sub": "Credencial Oficial MongoDB • Verificável via Credly ↗",
    "cert.c2Sub": "Código UC-d7c2ae04-604f-4e56-8372-8114755fc894 • Ver certificado ↗",
    "contact.eyebrow": "// VAMOS CONVERSAR?",
    "contact.title": "Aberto a oportunidades de Estágio e Júnior",
    "contact.desc":
      "Disponível para atuar em <strong>Engenharia de Dados</strong> ou <strong>Desenvolvimento Back-end</strong> (Presencial/Híbrido em Recife, PE ou Remoto para todo o Brasil).",
    "contact.copyEmail": "Copiar E-mail",
    "contact.openCv": "Abrir Currículo (PDF)",
    "toast.copied": "Copiado para a área de transferência!",
    "cmd.placeholder": "Digite um comando, projeto ou tecnologia..."
  },
  en: {
    "nav.about": "About",
    "nav.live": "Live Runs",
    "nav.playground": "ETL Playground",
    "nav.projects": "Projects",
    "live.eyebrow": "// REAL DOCKER CONTAINER EXECUTION",
    "live.title": "Projects Running in Action",
    "live.subtitle": "Verified screenshots and real telemetry captured from running Docker pipelines (Kafka, Airflow, FastAPI, PostgreSQL 16, MongoDB 7, and AWS LocalStack).",
    "live.t0": "📊 Streamlit + Kafka (2,082 orders)",
    "live.t1": "⚙️ Apache Airflow DAG (25+ runs)",
    "live.t2": "🏛️ FastAPI Lakehouse OLTP (200 OK)",
    "live.t3": "☁️ AWS LocalStack (S3 + DynamoDB)",
    "live.t4": "🗄️ SQL + MongoDB (Polyglot)",
    "live.inspectBtn": "Full Architecture",
    "live.zoomBtn": "Full Screen",
    "proj.liveBadge": "Running • PG16 + Mongo rs0 + FastAPI",
    "proj.liveBadgeEcom": "Running • 2,082 Orders + 25 DAG Runs",
    "proj.liveBadgeAws": "Running • S3 Raw/Processed + DynamoDB",
    "proj.liveBadgeOnb": "Running • 40 Records SQL ↔ MongoDB",
    "etl.eyebrow": "// HANDS-ON DATA SIMULATOR",
    "etl.title": "Interactive Playground: Live ETL Pipeline",
    "etl.runBtn": "Run ETL Pipeline",
    "etl.resetBtn": "↺ Reset Raw Data",
    "etl.s1": "1. Raw JSON Ingestion",
    "etl.s2": "2. Dedup & Null Quality Gate (Pandas)",
    "etl.s3": "3. Type Casting & SQL / Parquet Load",
    "etl.rawBadge": "4 dirty events",
    "etl.waitBadge": "Waiting to run...",
    "etl.doneBadge": "2 clean rows • 11ms",
    "etl.prompt": "Click \"Run ETL Pipeline\" to deduplicate records, route nulls to DLQ, normalize currency/strings, and load clean analytical rows.",
    "etl.summary": "✔ 4 read → 1 duplicate dropped (ORD-901) • 1 null routed to DLQ (ORD-902) → 2 valid rows committed in 11ms",
    "proj.p0Tag": "Data Lakehouse & CDC",
    "proj.p0Title": "E-commerce Data Lakehouse & CDC Platform",
    "proj.p0Desc": "End-to-end Data Engineering platform featuring a <strong>Polyglot OLTP</strong> foundation (<strong>PostgreSQL 16 + MongoDB 7 Replica Set</strong>), async <strong>FastAPI</strong> service, and chaos traffic simulator, architected for <strong>Debezium CDC + Kafka KRaft</strong>, <strong>MinIO Parquet</strong>, <strong>DuckDB/dbt (SCD2)</strong>, and <strong>Airflow</strong>.",
    "nav.stack": "Tech Stack",
    "nav.edu": "Education",
    "nav.contact": "Contact",
    "nav.cmd": "Commands",
    "nav.cv": "Resume PDF",
    "hero.status": "Open to Intern & Junior Roles • Recife, Brazil / Hybrid / Remote",
    "hero.lead":
      'Studying <strong>Systems Analysis & Development at CESAR School</strong>. I build <em>end-to-end</em> data pipelines, ETL workflows, and back-end applications combining <strong>Python, Java, and SQL</strong> with <strong>Apache Kafka, Airflow, Docker, and AWS (LocalStack)</strong>.',
    "hero.ctaPrimary": "Explore Projects",
    "hero.ctaSecondary": "Download Resume (ATS)",
    "about.eyebrow": "// ABOUT ME",
    "about.photoRole": "Data Engineering",
    "about.heading": "Hands-on Data Engineering: from real-time event streaming to analytics-ready data",
    "about.bio":
      'I am a <strong>Systems Analysis and Development student at CESAR School</strong> in Recife, embedded in the <strong>Porto Digital</strong> innovation hub, with a primary focus on <strong>Data Engineering</strong>. I design and build <em>end-to-end</em> data pipelines for event ingestion, <strong>ETL/ELT</strong> processing, and automated orchestration using <strong>Python, SQL, Apache Kafka, Apache Airflow, and Pandas</strong>, integrating relational and NoSQL storage (<strong>PostgreSQL, MongoDB, AWS S3, and DynamoDB</strong>) in <strong>Docker</strong> containers — backed by solid <strong>Java</strong> back-end foundations.',
    "about.stat1": "Hands-on Projects",
    "about.stat2": "Tools in Stack",
    "about.stat3": "SQL & NoSQL DBs",
    "about.stat4": "MongoDB Credentials",
    "about.card1Title": "End-to-End Data Pipelines",
    "about.card1Desc":
      "Hands-on implementation of event ingestion, ETL workflows, message streaming, and automated DAG orchestration using Apache Kafka, Airflow, Pandas, and Boto3.",
    "about.card2Title": "Back-end & Polyglot Persistence",
    "about.card2Desc":
      "Software development in Java (OOP) and Python integrating relational schemas (PostgreSQL) with document and key-value stores (MongoDB & DynamoDB).",
    "about.card3Title": "CESAR School & Porto Digital Hub",
    "about.card3Desc":
      "Academic journey connected to real urban innovation challenges in Recife, collaborating in agile squads from discovery to executive pitch.",
    "proj.eyebrow": "// ENGINEERING PORTFOLIO",
    "proj.title": "Technical & Innovation Projects",
    "proj.fAll": "All (5)",
    "proj.fData": "Data Engineering",
    "proj.fBack": "Back-end & NoSQL",
    "proj.fInov": "Product & Innovation",
    "proj.p1Tag": "Streaming & Orchestration",
    "proj.p1Title": "E-commerce Order Data Pipeline",
    "proj.p1Desc":
      'End-to-end data pipeline ingesting order events via <strong>Apache Kafka</strong>, orchestrated with <strong>Apache Airflow</strong>, persisted in <strong>PostgreSQL</strong>, and visualized in <strong>Streamlit</strong>, fully containerized with <strong>Docker</strong>.',
    "proj.p2Tag": "Cloud ETL & Serverless",
    "proj.p2Title": "AWS-Style Data Pipeline with LocalStack",
    "proj.p2Desc":
      '<strong>ETL</strong> data extraction, cleaning, and transformation pipeline in <strong>Python</strong> & <strong>Pandas</strong>, integrating via <strong>Boto3</strong> with simulated cloud services in <strong>LocalStack</strong> for <strong>AWS S3</strong> and <strong>AWS DynamoDB</strong>.',
    "proj.p3Tag": "Polyglot Persistence",
    "proj.p3Title": "Hybrid SQL & NoSQL Onboarding System",
    "proj.p3Desc":
      '<strong>Python</strong> back-end application designed with polyglot persistence, combining transactional integrity in <strong>PostgreSQL</strong> for core records with flexible <strong>MongoDB</strong> documents for dynamic onboarding steps.',
    "proj.p4Tag": "Porto Digital Challenge",
    "proj.p4Title": 'Falaê Recife — "Resolve esse B.O" Program',
    "proj.p4Desc":
      'Collaborative squad development of a <strong>B2G SaaS</strong> platform for urban operational intelligence during an intensive 30-day challenge promoted by <strong>Porto Digital</strong> alongside <strong>CESAR School</strong>.',
    "proj.xrayBtn": "Watch Running & Architecture",
    "proj.repoBtn": "GitHub",
    "stack.eyebrow": "// TECH ARSENAL",
    "stack.title": "Stack Organized by Layer",
    "stack.c1": "Programming & Querying",
    "stack.c2": "Streaming, ETL & Orchestration",
    "stack.c3": "Relational & Non-Relational",
    "stack.c4": "Infrastructure & Version Control",
    "edu.eyebrow": "// EDUCATION & LANGUAGES",
    "edu.title": "Academic Background",
    "edu.period": "2026 – Dec/2028 (Expected) • Recife, Brazil",
    "edu.degree": "Systems Analysis and Development (ADS)",
    "edu.org": "CESAR School — Associate Degree in Technology",
    "edu.desc":
      "Hands-on software engineering program embedded in the Porto Digital ecosystem, focused on OOP, Data Structures, Relational/NoSQL Databases, and Software Architecture.",
    "edu.langPt": "Portuguese",
    "edu.langPtLvl": "Native",
    "edu.langEn": "English",
    "edu.langEnLvl": "Basic to Intermediate (Technical documentation reading)",
    "cert.eyebrow": "// VERIFIABLE CREDENTIALS",
    "cert.title": "Licenses & Certifications",
    "cert.c1Sub": "Official MongoDB Skill Badge • Verified on Credly ↗",
    "cert.c2Sub": "Credential UC-d7c2ae04-604f-4e56-8372-8114755fc894 • View ↗",
    "contact.eyebrow": "// LET'S CONNECT",
    "contact.title": "Open to Internship & Junior Opportunities",
    "contact.desc":
      "Available for <strong>Data Engineering</strong> or <strong>Back-end Development</strong> roles (On-site/Hybrid in Recife or Remote).",
    "contact.copyEmail": "Copy Email",
    "contact.openCv": "Open Resume (PDF)",
    "toast.copied": "Copied to clipboard!",
    "cmd.placeholder": "Type a command, project, or technology..."
  }
};

const ROLES_BY_LANG = {
  pt: [
    "Engenharia de Dados & Back-end",
    "Pipelines com Kafka & Airflow",
    "Python • Java • SQL & NoSQL",
    "Arquiteturas Docker & Cloud AWS"
  ],
  en: [
    "Data Engineering & Back-end Dev",
    "Streaming with Kafka & Airflow",
    "Python • Java • SQL & NoSQL",
    "Docker & AWS Cloud Pipelines"
  ]
};

/* =========================================================
   1. PIPELINE INSPECTOR WITH LIVE TELEMETRY & TOOL SYMBOLS
   ========================================================= */
const PIPELINE_KEYS = ["ecommerce", "aws", "polyglot"];
const PIPELINES = {
  ecommerce: {
    filename: "pipeline-ecommerce.yml",
    runtimeIcon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzNBNEQ1NCIgZD0iTTczLjggNTAuOGgxMS4zdjExLjVoNS43YzIuNiAwIDUuMy0uNSA3LjgtMS4zIDEuMi0uNCAyLjYtMSAzLjgtMS43LTEuNi0yLjEtMi40LTQuNy0yLjYtNy4zLS4zLTMuNS40LTguMSAyLjgtMTAuOGwxLjItMS40IDEuNCAxLjFjMy42IDIuOSA2LjUgNi44IDcuMSAxMS40IDQuMy0xLjMgOS4zLTEgMTMuMSAxLjJsMS41LjktLjggMS42Yy0zLjIgNi4yLTkuOSA4LjItMTYuNCA3LjgtOS44IDI0LjMtMzEgMzUuOC01Ni44IDM1LjgtMTMuMyAwLTI1LjUtNS0zMi41LTE2LjhsLS4xLS4yLTEtMi4xYy0yLjQtNS4yLTMuMS0xMC45LTIuNi0xNi42bC4yLTEuN2g5LjZWNTAuOGgxMS4zVjM5LjZoMjIuNVYyOC4zaDEzLjV2MjIuNXoiLz48cGF0aCBmaWxsPSIjMDBBQURBIiBkPSJNMTEwLjQgNTUuMWMuOC01LjktMy42LTEwLjUtNi40LTEyLjctMy4xIDMuNi0zLjYgMTMuMiAxLjMgMTcuMi0yLjggMi40LTguNSA0LjctMTQuNSA0LjdIMTguNmMtLjYgNi4yLjUgMTEuOSAzIDE2LjhsLjggMS41Yy41LjkgMS4xIDEuNyAxLjcgMi42IDMgLjIgNS43LjMgOC4yLjIgNC45LS4xIDguOS0uNyAxMi0xLjcuNS0uMi45LjEgMS4xLjUuMi41LS4xLjktLjUgMS4xLS40LjEtLjguMy0xLjMuNC0yLjQuNy01IDEuMS04LjMgMS4zaC0uNmMtMS4zLjEtMi43LjEtNC4yLjEtMS42IDAtMy4xIDAtNC45LS4xIDYgNi44IDE1LjQgMTAuOCAyNy4yIDEwLjggMjUgMCA0Ni4yLTExLjEgNTUuNS0zNS45IDYuNy43IDEzLjEtMSAxNi02LjctNC41LTIuNy0xMC41LTEuOC0xMy45LS4xeiIvPjxwYXRoIGZpbGw9IiMyOEI4RUIiIGQ9Ik0xMTAuNCA1NS4xYy44LTUuOS0zLjYtMTAuNS02LjQtMTIuNy0zLjEgMy42LTMuNiAxMy4yIDEuMyAxNy4yLTIuOCAyLjQtOC41IDQuNy0xNC41IDQuN2gtNjhjLS4zIDkuNSAzLjIgMTYuNyA5LjUgMjEgNC45LS4xIDguOS0uNyAxMi0xLjcuNS0uMi45LjEgMS4xLjUuMi41LS4xLjktLjUgMS4xLS40LjEtLjguMy0xLjMuNC0yLjQuNy01LjIgMS4yLTguNSAxLjRsLS4xLS4xYzguNSA0LjQgMjAuOCA0LjMgMzUtMS4xIDE1LjgtNi4xIDMwLjYtMTcuNyA0MC45LTMwLjktLjIuMS0uNC4xLS41LjJ6Ii8+PHBhdGggZmlsbD0iIzAyOEJCOCIgZD0iTTE4LjcgNzEuOGMuNCAzLjMgMS40IDYuNCAyLjkgOS4zbC44IDEuNWMuNS45IDEuMSAxLjcgMS43IDIuNiAzIC4yIDUuNy4zIDguMi4yIDQuOS0uMSA4LjktLjcgMTItMS43LjUtLjIuOS4xIDEuMS41LjIuNS0uMS45LS41IDEuMS0uNC4xLS44LjMtMS4zLjQtMi40LjctNS4yIDEuMi04LjUgMS40aC0uNGMtMS4zLjEtMi43LjEtNC4xLjEtMS42IDAtMy4yIDAtNC45LS4xIDYgNi44IDE1LjUgMTAuOCAyNy4zIDEwLjggMjEuNCAwIDQwLTguMSA1MC44LTI2SDE4Ljd2LS4xeiIvPjxwYXRoIGZpbGw9IiMwMTlCQzYiIGQ9Ik0yMy41IDcxLjhjMS4zIDUuOCA0LjMgMTAuNCA4LjggMTMuNSA0LjktLjEgOC45LS43IDEyLTEuNy41LS4yLjkuMSAxLjEuNS4yLjUtLjEuOS0uNSAxLjEtLjQuMS0uOC4zLTEuMy40LTIuNC43LTUuMiAxLjItOC42IDEuNCA4LjUgNC40IDIwLjggNC4zIDM0LjktMS4xIDguNS0zLjMgMTYuOC04LjIgMjQuMi0xNC4xSDIzLjV6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiMwMEFDRDMiIGQ9Ik0yOC40IDUyLjdoOS44djkuOGgtOS44di05Ljh6bS44LjhoLjh2OC4xaC0uOHYtOC4xem0xLjQgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXptMy0xMmg5Ljh2OS44aC05Ljh2LTkuOHptLjkuOGguOHY4LjFoLS44di04LjF6bTEuNCAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNCAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMjNDMkVFIiBkPSJNMzkuNiA1Mi43aDkuOHY5LjhoLTkuOHYtOS44em0uOS44aC44djguMWgtLjh2LTguMXptMS40IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXptMS40IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiMwMEFDRDMiIGQ9Ik01MC45IDUyLjdoOS44djkuOGgtOS44di05Ljh6bS44LjhoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXptMS40IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXoiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzIzQzJFRSIgZD0iTTUwLjkgNDEuNWg5Ljh2OS44aC05Ljh2LTkuOHptLjguOGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xem0xLjQgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xem0zLjEgMTAuNEg3MnY5LjhoLTkuOHYtOS44em0uOC44aC44djguMUg2M3YtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNCAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXoiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzAwQUNEMyIgZD0iTTYyLjIgNDEuNUg3MnY5LjhoLTkuOHYtOS44em0uOC44aC44djguMUg2M3YtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNCAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXoiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzIzQzJFRSIgZD0iTTYyLjIgMzAuMkg3MlY0MGgtOS44di05Ljh6bS44LjhoLjh2OC4xSDYzVjMxem0xLjUgMGguOHY4LjFoLS44VjMxem0xLjQgMGguOHY4LjFoLS44VjMxem0xLjUgMGguOHY4LjFoLS44VjMxem0xLjUgMGguOHY4LjFoLS44VjMxem0xLjUgMGguOHY4LjFoLS44VjMxeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMDBBQ0QzIiBkPSJNNzMuNSA1Mi43aDkuOHY5LjhoLTkuOHYtOS44em0uOC44aC44djguMWgtLjh2LTguMXptMS40IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6bTEuNSAwaC44djguMWgtLjh2LTguMXptMS41IDBoLjh2OC4xaC0uOHYtOC4xem0xLjUgMGguOHY4LjFoLS44di04LjF6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNENEVFRjEiIGQ9Ik00OC44IDc4LjNjMS41IDAgMi43IDEuMiAyLjcgMi43IDAgMS41LTEuMiAyLjctMi43IDIuNy0xLjUgMC0yLjctMS4yLTIuNy0yLjcgMC0xLjUgMS4yLTIuNyAyLjctMi43Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiMzQTRENTQiIGQ9Ik00OC44IDc5LjFjLjIgMCAuNSAwIC43LjEtLjIuMS0uNC40LS40LjcgMCAuNC40LjguOC44LjMgMCAuNi0uMi43LS40LjEuMi4xLjUuMS43IDAgMS4xLS45IDEuOS0xLjkgMS45LTEuMSAwLTEuOS0uOS0xLjktMS45IDAtMSAuOC0xLjkgMS45LTEuOU0xLjEgNzIuOGgxMjUuNGMtMi43LS43LTguNi0xLjYtNy43LTUuMi01IDUuNy0xNi45IDQtMjAgMS4yLTMuNCA0LjktMjMgMy0yNC4zLS44LTQuMiA1LTE3LjMgNS0yMS41IDAtMS40IDMuOC0yMSA1LjctMjQuMy44LTMgMi44LTE1IDQuNS0yMC0xLjIgMS4xIDMuNS00LjkgNC41LTcuNiA1LjIiLz48cGF0aCBmaWxsPSIjQkZEQkUwIiBkPSJNNTYgOTcuOGMtNi43LTMuMi0xMC4zLTcuNS0xMi40LTEyLjItMi41LjctNS41IDEuMi04LjkgMS40LTEuMy4xLTIuNy4xLTQuMS4xLTEuNyAwLTMuNCAwLTUuMi0uMSA2IDYgMTMuNiAxMC43IDI3LjUgMTAuOEg1NnoiLz48cGF0aCBmaWxsPSIjRDRFRUYxIiBkPSJNNDYuMSA4OS45Yy0uOS0xLjMtMS44LTIuOC0yLjUtNC4zLTIuNS43LTUuNSAxLjItOC45IDEuNCAyLjMgMS4yIDUuNyAyLjQgMTEuNCAyLjl6Ii8+PC9zdmc+",
    baseRate: 1280,
    unit: "evt/s",
    latency: "14ms",
    steps: {
      pt: [
        {
          step: "01 • INGESTÃO",
          idleStatus: "● TÓPICO OK",
          activeStatus: "⚡ STREAMING KAFKA",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNODYuNzU4IDcwLjg5Yy00Ljk5MiAwLTkuNDY1IDIuMjA4LTEyLjUyOCA1LjY4bC03Ljg1MS01LjU0N2EyMS4yNzUgMjEuMjc1IDAgMDAxLjMxMi03LjMyYzAtMi41MzEtLjQ2LTQuOTUtMS4yNy03LjIwM2w3LjgzNy01LjQ4OGMzLjA2MiAzLjQ1NyA3LjUyMyA1LjY1MiAxMi41IDUuNjUyIDkuMjA3IDAgMTYuNzAzLTcuNDggMTYuNzAzLTE2LjY3MiAwLTkuMTk1LTcuNDk2LTE2LjY3Mi0xNi43MDMtMTYuNjcyLTkuMjExIDAtMTYuNzA3IDcuNDc3LTE2LjcwNyAxNi42NzIgMCAxLjY0NS4yNSAzLjIzLjY5OSA0LjczNWwtNy44NCA1LjQ4OGEyMS41NzggMjEuNTc4IDAgMDAtMTMuMzYtNy43NDZ2LTkuNDNjNy41NjctMS41ODYgMTMuMjctOC4yOTMgMTMuMjctMTYuMzEyQzYyLjgyIDcuNTMgNTUuMzI0LjA1NSA0Ni4xMTcuMDU1Yy05LjIxIDAtMTYuNzA3IDcuNDc2LTE2LjcwNyAxNi42NzIgMCA3LjkxIDUuNTU1IDE0LjUzOSAxMi45NjkgMTYuMjM4djkuNTQ3Yy0xMC4xMTcgMS43NzMtMTcuODQgMTAuNTktMTcuODQgMjEuMTkxIDAgMTAuNjUyIDcuNzk3IDE5LjUgMTcuOTkyIDIxLjIxMVY5NWMtNy40OTIgMS42NC0xMy4xMiA4LjMwOS0xMy4xMiAxNi4yNzMgMCA5LjE5NiA3LjQ5NSAxNi42NzIgMTYuNzA2IDE2LjY3MiA5LjIwNyAwIDE2LjcwMy03LjQ3NiAxNi43MDMtMTYuNjcyIDAtNy45NjQtNS42MjktMTQuNjMyLTEzLjExNy0xNi4yNzNWODQuOTE0YTIxLjU5MiAyMS41OTIgMCAwMDEzLjEzMy03LjYyNWw3LjkwMiA1LjU4NmExNi40NSAxNi40NSAwIDAwLS42ODcgNC42ODhjMCA5LjE5NSA3LjQ5NiAxNi42NzEgMTYuNzA3IDE2LjY3MSA5LjIwNyAwIDE2LjcwMy03LjQ3NiAxNi43MDMtMTYuNjcxIDAtOS4xOTYtNy40OTYtMTYuNjcyLTE2LjcwMy0xNi42NzJ6bTAtMzguOTg0YzQuNDY1IDAgOC4wOTcgMy42MyA4LjA5NyA4LjA4NiAwIDQuNDUzLTMuNjMyIDguMDgyLTguMDk3IDguMDgyLTQuNDY5IDAtOC4xMDItMy42MjktOC4xMDItOC4wODIgMC00LjQ1NyAzLjYzMy04LjA4NiA4LjEwMi04LjA4NnptLTQ4Ljc0Mi0xNS4xOGMwLTQuNDU2IDMuNjMyLTguMDgxIDguMTAxLTguMDgxIDQuNDY1IDAgOC4wOTggMy42MjUgOC4wOTggOC4wODIgMCA0LjQ1Ny0zLjYzMyA4LjA4Mi04LjA5OCA4LjA4Mi00LjQ2OSAwLTguMTAxLTMuNjI1LTguMTAxLTguMDgyem0xNi4xOTkgOTQuNTQ3YzAgNC40NTctMy42MzMgOC4wODItOC4wOTggOC4wODItNC40NjkgMC04LjEwMS0zLjYyNS04LjEwMS04LjA4MiAwLTQuNDU3IDMuNjMyLTguMDgyIDguMTAxLTguMDgyIDQuNDY1IDAgOC4wOTggMy42MjUgOC4wOTggOC4wODJ6bS04LjEwMi0zNi4yOTZjLTYuMjI2IDAtMTEuMjkzLTUuMDU5LTExLjI5My0xMS4yNzQgMC02LjIxOSA1LjA2Ny0xMS4yNzcgMTEuMjkzLTExLjI3NyA2LjIzIDAgMTEuMjk3IDUuMDU4IDExLjI5NyAxMS4yNzcgMCA2LjIxNS01LjA2NiAxMS4yNzQtMTEuMjk3IDExLjI3NHptNDAuNjQ1IDIwLjY2OGMtNC40NjkgMC04LjEwMi0zLjYyNS04LjEwMi04LjA4MiAwLTQuNDU4IDMuNjMzLTguMDgzIDguMTAyLTguMDgzIDQuNDY1IDAgOC4wOTcgMy42MjUgOC4wOTcgOC4wODIgMCA0LjQ1OC0zLjYzMiA4LjA4My04LjA5NyA4LjA4M3ptMCAwIiBmaWxsPSIjMjJEM0VFIi8+PC9zdmc+DQo="],
          title: "Apache Kafka",
          desc: "Recebimento de eventos de pedidos em tempo real"
        },
        {
          step: "02 • ORQUESTRAÇÃO",
          idleStatus: "● DAG #25 OK",
          activeStatus: "⚡ EXECUTANDO DAG",
          icons: ["data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Im0yLjU0NDEgMTI3IDYwLjgwOS02Mi4zMzJhMS4xMjQgMS4xMjQgMCAwIDAgMC4xMzU5LTEuNDM2OGMtMy42OTc3LTUuMTYyNS0xMC41MjEtNi4wNTc4LTEzLjA1LTkuNTI2OC03LjQ5MDMtMTAuMjc1LTkuMzkwOS0xNi4wOTItMTIuNjEtMTUuNzMxYTAuOTgzNzQgMC45ODM3NCAwIDAgMC0wLjU4NDY0IDAuMzA4NWwtMjEuOTY2IDIyLjUxOGMtMTIuNjM4IDEyLjk0NC0xNC40NTQgNDEuNDc1LTE0Ljc4MiA2NS4zNjdhMS4xOTA4IDEuMTkwOCAwIDAgMCAyLjA0NzMgMC44MzI3M3oiIGZpbGw9IiMwMTdjZWUiLz4NCjxwYXRoIGQ9Im0xMjYuOTkgMTI1LjQ2LTYyLjMzMi02MC44MTNhMS4xMjQgMS4xMjQgMCAwIDAtMS40Mzg5LTAuMTM1OWMtNS4xNjI1IDMuNjk5OC02LjA1NzggMTAuNTIxLTkuNTI2OCAxMy4wNS0xMC4yNzUgNy40OTAzLTE2LjA5MiA5LjM5MDktMTUuNzMxIDEyLjYxYTAuOTgzNzQgMC45ODM3NCAwIDAgMCAwLjMwODUgMC41ODI0OGwyMi41MTggMjEuOTY2YzEyLjk0NCAxMi42MzggNDEuNDc1IDE0LjQ1NCA2NS4zNjcgMTQuNzgyYTEuMTkwOCAxLjE5MDggMCAwIDAgMC44MzQ4OS0yLjA0MDh6IiBmaWxsPSIjMDBhZDQ2Ii8+DQo8cGF0aCBkPSJtNjAuNzkyIDExMi43MmMtNy4wNzYtNi45MDM1LTEwLjM1NS0yMC41NTkgMy4yMDU4LTQ4LjcxOS0yMi4wNDYgOS44NTI1LTI5Ljc3MSAyMi44MDMtMjUuOTcyIDI2LjUxMXoiIGZpbGw9IiMwNGQ2NTkiLz4NCjxwYXRoIGQ9Im0xMjUuNDUgMS4wMTEzLTYwLjgwNyA2Mi4zMzJhMS4xMjE4IDEuMTIxOCAwIDAgMC0wLjEzNTkgMS40MzY4YzMuNjk5OCA1LjE2MjUgMTAuNTE5IDYuMDU3OCAxMy4wNSA5LjUyNjggNy40OTAzIDEwLjI3NSA5LjM5MyAxNi4wOTIgMTIuNjEgMTUuNzMxYTAuOTc5NDMgMC45Nzk0MyAwIDAgMCAwLjU4NDY0LTAuMzA4NWwyMS45NjYtMjIuNTE4YzEyLjYzOC0xMi45NDQgMTQuNDU0LTQxLjQ3NSAxNC43ODItNjUuMzY3YTEuMTkzIDEuMTkzIDAgMCAwLTIuMDQ5NS0wLjgzMjczeiIgZmlsbD0iIzAwYzdkNCIvPg0KPHBhdGggZD0ibTExMi43MyA2Ny4yMTFjLTYuOTAzNSA3LjA3Ni0yMC41NTkgMTAuMzU1LTQ4LjcyMS0zLjIwNTggOS44NTI1IDIyLjA0NiAyMi44MDMgMjkuNzcxIDI2LjUxMSAyNS45NzJ6IiBmaWxsPSIjMTFlMWVlIi8+DQo8cGF0aCBkPSJtMS4wMDE3IDIuNTQ5NSA2Mi4zMzIgNjAuODA3YTEuMTI0IDEuMTI0IDAgMCAwIDEuNDM2OCAwLjEzNTljNS4xNjI1LTMuNjk5OCA2LjA1NzgtMTAuNTIxIDkuNTI2OC0xMy4wNSAxMC4yNzUtNy40OTAzIDE2LjA5Mi05LjM5MDkgMTUuNzMxLTEyLjYxYTAuOTkwMjIgMC45OTAyMiAwIDAgMC0wLjMwODUtMC41ODQ2M2wtMjIuNTE4LTIxLjk2NmMtMTIuOTQ0LTEyLjYzOC00MS40NzUtMTQuNDU0LTY1LjM2Ny0xNC43ODJhMS4xOTA4IDEuMTkwOCAwIDAgMC0wLjgzMjczIDIuMDQ5NXoiIGZpbGw9IiNlNDM5MjEiLz4NCjxwYXRoIGQ9Im02Ny4yMTIgMTUuMjg0YzcuMDc2IDYuOTAzNSAxMC4zNTUgMjAuNTU5LTMuMjA1OCA0OC43MjEgMjIuMDQ2LTkuODUyNSAyOS43NzEtMjIuODA1IDI1Ljk3Mi0yNi41MTF6IiBmaWxsPSIjZmY3NTU3Ii8+DQo8cGF0aCBkPSJtMTUuMjc5IDYwLjhjNi45MDM1LTcuMDc2IDIwLjU1OS0xMC4zNTUgNDguNzIxIDMuMjA1OC05Ljg1MjUtMjIuMDQ2LTIyLjgwMy0yOS43NzEtMjYuNTExLTI1Ljk3MnoiIGZpbGw9IiMwY2I2ZmYiLz4NCjxjaXJjbGUgY3g9IjY0LjAwOSIgY3k9IjYzLjk5NSIgcj0iMi43MTgyIiBmaWxsPSIjNGE0ODQ4Ii8+DQo8L3N2Zz4="],
          title: "Apache Airflow",
          desc: "Agendamento, retry e monitoramento automatizado"
        },
        {
          step: "03 • STORAGE & VIEW",
          idleStatus: "● 2.082 ROWS",
          activeStatus: "⚡ ATUALIZANDO PAINEL",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNOTMuODA5IDkyLjExMmMuNzg1LTYuNTMzLjU1LTcuNDkyIDUuNDE2LTYuNDMzbDEuMjM1LjEwOGMzLjc0Mi4xNyA4LjYzNy0uNjAyIDExLjUxMy0xLjkzOCA2LjE5MS0yLjg3MyA5Ljg2MS03LjY2OCAzLjc1OC02LjQwOS0xMy45MjQgMi44NzMtMTQuODgxLTEuODQyLTE0Ljg4MS0xLjg0MiAxNC43MDMtMjEuODE1IDIwLjg0OS00OS41MDggMTUuNTQzLTU2LjI4Ny0xNC40Ny0xOC40ODktMzkuNTE3LTkuNzQ2LTM5LjkzNi05LjUybC0uMTM0LjAyNWMtMi43NTEtLjU3MS01LjgzLS45MTItOS4yODktLjk2OC02LjMwMS0uMTA0LTExLjA4MiAxLjY1Mi0xNC43MDkgNC40MDIgMCAwLTQ0LjY4My0xOC40MDktNDIuNjA0IDIzLjE1MS40NDIgOC44NDEgMTIuNjcyIDY2Ljg5OCAyNy4yNiA0OS4zNjIgNS4zMzItNi40MTIgMTAuNDg0LTExLjgzNCAxMC40ODQtMTEuODM0IDIuNTU4IDEuNjk5IDUuNjIyIDIuNTY3IDguODM0IDIuMjU1bC4yNDktLjIxMmMtLjA3OC43OTYtLjA0NCAxLjU3NS4wOTkgMi40OTctMy43NTcgNC4xOTktMi42NTMgNC45MzYtMTAuMTY2IDYuNDgyLTcuNjAyIDEuNTY2LTMuMTM2IDQuMzU1LS4yMjEgNS4wODQgMy41MzUuODg0IDExLjcxMiAyLjEzNiAxNy4yMzgtNS41OThsLS4yMi44ODJjMS40NzQgMS4xOCAxLjM3NSA4LjQ3NyAxLjU4MyAxMy42OS4yMDkgNS4yMTQuNTU4IDEwLjA3OSAxLjYyMSAxMi45NDggMS4wNjMgMi44NjggMi4zMTcgMTAuMjU2IDEyLjE5MSA4LjE0IDguMjUyLTEuNzY0IDE0LjU2MS00LjMwOSAxNS4xMzYtMjcuOTg1Ii8+PHBhdGggZD0iTTc1LjQ1OCAxMjUuMjU2Yy00LjM2NyAwLTcuMjExLTEuNjg5LTguOTM4LTMuMzItMi42MDctMi40Ni0zLjY0MS01LjYyOS00LjI1OS03LjUyMmwtLjI2Ny0uNzljLTEuMjQ0LTMuMzU4LTEuNjY2LTguMTkzLTEuOTE2LTE0LjQxOS0uMDM4LS45MzUtLjA2NC0xLjg5OC0uMDkzLTIuOTE5LS4wMjEtLjc0Ny0uMDQ3LTEuNjg0LS4wODUtMi42NjRhMTguOCAxOC44IDAgMDEtNC45NjIgMS41NjhjLTMuMDc5LjUyNi02LjM4OS4zNTYtOS44NC0uNTA3LTIuNDM1LS42MDktNC45NjUtMS44NzEtNi40MDctMy44Mi00LjIwMyAzLjY4MS04LjIxMiAzLjE4Mi0xMC4zOTYgMi40NTMtMy44NTMtMS4yODUtNy4zMDEtNC44OTYtMTAuNTQyLTExLjAzNy0yLjMwOS00LjM3NS00LjU0Mi0xMC4wNzUtNi42MzgtMTYuOTQzLTMuNjUtMTEuOTYtNS45NjktMjQuNTU3LTYuMTc1LTI4LjY5M0M0LjI5MiAyMy42OTggNy43NzcgMTQuNDQgMTUuMjk2IDkuMTI5IDI3LjE1Ny43NTEgNDUuMTI4IDUuNjc4IDUxLjY4IDcuOTE1YzQuNDAyLTIuNjUzIDkuNTgxLTMuOTQ0IDE1LjQzMy0zLjg1MSAzLjE0My4wNTEgNi4xMzYuMzI3IDguOTE2LjgyMyAyLjktLjkxMiA4LjYyOC0yLjIyMSAxNS4xODUtMi4xMzkgMTIuMDgxLjE0NCAyMi4wOTIgNC44NTIgMjguOTQ5IDEzLjYxNSA0Ljg5NCA2LjI1MiAyLjQ3NCAxOS4zODEuNTk3IDI2LjY1MS0yLjY0MiAxMC4yMjYtNy4yNzEgMjEuMTAyLTEyLjk1NyAzMC41NyAxLjU0NC4wMTEgMy43ODEtLjE3NCA2Ljk2MS0uODMxIDYuMjc0LTEuMjk1IDguMTA5IDIuMDY5IDguNjA3IDMuNTc1IDEuOTk1IDYuMDQyLTYuNjc3IDEwLjYwOC05LjM4MiAxMS44NjQtMy40NjYgMS42MDktOS4xMTcgMi41ODktMTMuNzQ1IDIuMzc3bC0uMjAyLS4wMTMtMS4yMTYtLjEwNy0uMTIgMS4wMTQtLjExNi45OTFjLS4zMTEgMTEuOTk5LTIuMDI1IDE5LjU5OC01LjU1MiAyNC42MTktMy42OTcgNS4yNjQtOC44MzUgNi43MzktMTMuMzYxIDcuNzA5LTEuNTQ0LjMzLTIuOTQ3LjQ3NC00LjIxOS40NzR6bS05LjE5LTQzLjY3MWMyLjgxOSAyLjI1NiAzLjA2NiA2LjUwMSAzLjI4NyAxNC40MzQuMDI4Ljk5LjA1NCAxLjkyNy4wODkgMi44MDIuMTA2IDIuNjUuMzU1IDguODU1IDEuMzI3IDExLjQ3Ny4xMzcuMzcxLjI2Ljc0Ny4zOSAxLjE0NiAxLjA4MyAzLjMxNiAxLjYyNiA0Ljk3OSA2LjMwOSAzLjk3OCAzLjkzMS0uODQzIDUuOTUyLTEuNTk5IDcuNTM0LTMuODUxIDIuMjk5LTMuMjc0IDMuNTg1LTkuODYgMy44MjEtMTkuNTc1bDQuNzgzLjExNi00Ljc1LS41Ny4xNC0xLjE4NmMuNDU1LTMuOTEuNzgzLTYuNzM0IDMuMzk2LTguNjAyIDIuMDk3LTEuNDk4IDQuNDg2LTEuMzUzIDYuMzg5LTEuMDEtMi4wOTEtMS41OC0yLjY2OS0zLjQzMy0yLjgyMy00LjE5M2wtLjM5OS0xLjk2NSAxLjEyMS0xLjY2M2M2LjQ1Ny05LjU4IDExLjc4MS0yMS4zNTQgMTQuNjA5LTMyLjMwNCAyLjkwNi0xMS4yNTEgMi4wMi0xNy4yMjYgMS4xMzQtMTguMzU2LTExLjcyOS0xNC45ODctMzIuMDY4LTguNzk5LTM0LjE5Mi04LjA5N2wtLjM1OS4xOTQtMS44LjMzNS0uOTIyLS4xOTFjLTIuNTQyLS41MjgtNS4zNjYtLjgyLTguMzkzLS44NjktNC43NTYtLjA4LTguNTkzIDEuMDQ0LTExLjczOSAzLjQzMWwtMi4xODMgMS42NTUtMi41MzMtMS4wNDNjLTUuNDEyLTIuMjEzLTIxLjMwOC02LjY2Mi0yOS42OTYtLjcyMS00LjY1NiAzLjI5OC02Ljc3NyA5Ljc2LTYuMzA1IDE5LjIwNy4xNTYgMy4xMTkgMi4yNzUgMTQuOTI2IDUuNzcxIDI2LjM3NyA0LjgzMSAxNS44MjUgOS4yMjEgMjEuMDgyIDExLjA1NCAyMS42OTMuMzIuMTA4IDEuMTUtLjUzNyAxLjk3Ni0xLjUyOWEyNzAuNzA4IDI3MC43MDggMCAwMTEwLjY5NC0xMi4wN2wyLjc3LTIuOTE1IDMuMzQ5IDIuMjI1YzEuMzUuODk3IDIuODM5IDEuNDA2IDQuMzY4IDEuNTAybDcuOTg3LTYuODEyLTEuMTU3IDExLjgwOGMtLjAyNi4yNjUtLjAzOS42MjYuMDY1IDEuMjk2bC4zNDggMi4yMzgtMS41MSAxLjY4OC0uMTc0LjE5NiA0LjM4OCAyLjAyNSAxLjgzNi0yLjMwMXoiLz48cGF0aCBmaWxsPSIjMzM2NzkxIiBkPSJNMTE1LjczMSA3Ny40NGMtMTMuOTI1IDIuODczLTE0Ljg4Mi0xLjg0Mi0xNC44ODItMS44NDIgMTQuNzAzLTIxLjgxNiAyMC44NDktNDkuNTEgMTUuNTQ1LTU2LjI4N0MxMDEuOTI0LjgyMyA3Ni44NzUgOS41NjYgNzYuNDU3IDkuNzkzbC0uMTM1LjAyNGMtMi43NTEtLjU3MS01LjgzLS45MTEtOS4yOTEtLjk2Ny02LjMwMS0uMTAzLTExLjA4IDEuNjUyLTE0LjcwNyA0LjQwMiAwIDAtNDQuNjg0LTE4LjQwOC00Mi42MDYgMjMuMTUxLjQ0MiA4Ljg0MiAxMi42NzIgNjYuODk5IDI3LjI2IDQ5LjM2MyA1LjMzMi02LjQxMiAxMC40ODMtMTEuODM0IDEwLjQ4My0xMS44MzQgMi41NTkgMS42OTkgNS42MjIgMi41NjcgOC44MzMgMi4yNTVsLjI1LS4yMTJjLS4wNzguNzk2LS4wNDIgMS41NzUuMSAyLjQ5Ny0zLjc1OCA0LjE5OS0yLjY1NCA0LjkzNi0xMC4xNjcgNi40ODItNy42MDIgMS41NjYtMy4xMzYgNC4zNTUtLjIyIDUuMDg0IDMuNTM0Ljg4NCAxMS43MTIgMi4xMzYgMTcuMjM3LTUuNTk4bC0uMjIxLjg4MmMxLjQ3MyAxLjE4IDIuNTA3IDcuNjcyIDIuMzM0IDEzLjU1Ny0uMTc0IDUuODg1LS4yOSA5LjkyNi44NzEgMTMuMDgyIDEuMTYgMy4xNTYgMi4zMTYgMTAuMjU2IDEyLjE5MiA4LjE0IDguMjUyLTEuNzY4IDEyLjUyOC02LjM1MSAxMy4xMjQtMTMuOTk1LjQyMi01LjQzNSAxLjM3Ny00LjYzMSAxLjQzOC05LjQ5bC43NjctMi4zYy44ODQtNy4zNjcuMTQtOS43NDMgNS4yMjUtOC42MzhsMS4yMzUuMTA4YzMuNzQyLjE3IDguNjM5LS42MDIgMTEuNTE0LTEuOTM4IDYuMTktMi44NzEgOS44NjEtNy42NjcgMy43NTgtNi40MDh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTc1Ljk1NyAxMjIuMzA3Yy04LjIzMiAwLTEwLjg0LTYuNTE5LTExLjkwNy05LjE4NS0xLjU2Mi0zLjkwNy0xLjg5OS0xOS4wNjktMS41NTEtMzEuNTAzYTEuNTkgMS41OSAwIDAxMS42NC0xLjU1IDEuNTk0IDEuNTk0IDAgMDExLjU1IDEuNjM5Yy0uNDAxIDE0LjM0MS4xNjggMjcuMzM3IDEuMzI0IDMwLjIyOSAxLjgwNCA0LjUwOSA0LjU0IDguNDUzIDEyLjI3NSA2Ljc5NiA3LjM0My0xLjU3NSAxMC4wOTMtNC4zNTkgMTEuMzE4LTExLjQ2Ljk0LTUuNDQ5IDIuNzk5LTIwLjk1MSAzLjAyOC0yNC4wMWExLjU5MyAxLjU5MyAwIDAxMS43MS0xLjQ3MiAxLjU5NyAxLjU5NyAwIDAxMS40NzIgMS43MWMtLjIzOSAzLjE4NS0yLjA4OSAxOC42NTctMy4wNjUgMjQuMzE1LTEuNDQ2IDguMzg3LTUuMTg1IDEyLjE5MS0xMy43OTQgMTQuMDM3LTEuNDYzLjMxMy0yLjc5Mi40NTMtNCAuNDU0ek0zMS4zMjEgOTAuNDY2YTYuNzEgNi43MSAwIDAxLTIuMTE2LS4zNWMtNS4zNDctMS43ODQtMTAuNDQtMTAuNDkyLTE1LjEzOC0yNS44ODUtMy41NzYtMTEuNzE3LTUuODQyLTIzLjk0Ny02LjA0MS0yNy45MjItLjU4OS0xMS43ODQgMi40NDUtMjAuMTIxIDkuMDItMjQuNzc4IDEzLjAwNy05LjIxNiAzNC44ODgtLjQ0IDM1LjgxMy0uMDYyYTEuNTk2IDEuNTk2IDAgMDEtMS4yMDcgMi45NTVjLS4yMTEtLjA4Ni0yMS4xOTMtOC40OTItMzIuNzY4LS4yODUtNS42MjIgMy45ODYtOC4yMDMgMTEuMzkyLTcuNjcyIDIyLjAxMS4xNjcgMy4zNDkgMi4yODQgMTUuMjg1IDUuOTA2IDI3LjE0OSA0LjE5NCAxMy43NDIgOC45NjcgMjIuNDEzIDEzLjA5NiAyMy43OS42NDguMjE2IDIuNjIuODczIDUuNDM5LTIuNTE3QTI0NS4yNzIgMjQ1LjI3MiAwIDAxNDUuODggNzMuMDQ2YTEuNTk2IDEuNTk2IDAgMDEyLjMwNCAyLjIwOGMtLjA0OC4wNS00Ljg0NyA1LjA2Ny0xMC4wNzcgMTEuMzU5LTIuNDc3IDIuOTc5LTQuODUxIDMuODUzLTYuNzg2IDMuODUzem02OS40MjktMTMuNDQ1YTEuNTk2IDEuNTk2IDAgMDEtMS4zMjItMi40ODdjMTQuODYzLTIyLjA1NSAyMC4wOC00OC43MDQgMTUuNjEyLTU0LjQxNC01LjYyNC03LjE4Ni0xMy41NjUtMTAuOTM5LTIzLjYwNC0xMS4xNTYtNy40MzMtLjE2LTEzLjM0MSAxLjczOC0xNC4zMDcgMi4wNjlsLS4yNDMuMDk5Yy0uOTcxLjMwNS0xLjcxNi0uMjI3LTEuOTk3LS44NDlhMS42IDEuNiAwIDAxLjYzMS0yLjAyNWMuMDQ2LS4wMjcuMTkyLS4wODkuNDI5LS4xNzZsLS4wMjEuMDA2LjAyMS0uMDA3YzEuNjQxLS42MDEgNy42MzktMi40IDE1LjA2OC0yLjMxNSAxMS4xMDguMTE4IDIwLjI4NCA0LjQwMSAyNi41MzQgMTIuMzg4IDIuOTU3IDMuNzc5IDIuOTY0IDEyLjQ4NS4wMTkgMjMuODg3LTMuMDAyIDExLjYyNS04LjY1MSAyNC4xMTgtMTUuNDk3IDM0LjI3Ny0uMzA2LjQ1Ny0uODEuNzAzLTEuMzIzLjcwM3ptLjc2IDEwLjIxYy0yLjUzOCAwLTQuODEzLS4zNTgtNi4xNzUtMS4xNzQtMS40LS44MzktMS42NjctMS45NzktMS43MDItMi41ODQtLjM4Mi02LjcxIDMuMzItNy44NzggNS4yMDgtOC40MTEtLjI2My0uMzk4LS42MzctLjg2Ni0xLjAyNC0xLjM0OS0xLjEwMS0xLjM3Ni0yLjYwOS0zLjI2LTMuNzcxLTYuMDc4LS4xODItLjQ0LS43NTItMS40NjMtMS40MTItMi42NDgtMy41NzktNi40MTgtMTEuMDI2LTE5Ljc3My02LjI0Mi0yNi42MTIgMi4yMTQtMy4xNjUgNi42MjMtNC40MTEgMTMuMTE5LTMuNzE2Qzk3LjYgMjguODM3IDg4LjUgMTAuNjI1IDY2LjkwNyAxMC4yNzFjLTYuNDk0LS4xMDgtMTEuODIgMS44ODktMTUuODIyIDUuOTMtOC45NiA5LjA0OS04LjYzNiAyNS40MjItOC42MzEgMjUuNTg2YTEuNTk1IDEuNTk1IDAgMTEtMy4xOS4wODRjLS4wMi0uNzI3LS4zNTQtMTcuOTA5IDkuNTU0LTI3LjkxNkM1My40NTUgOS4yNzIgNTkuNTU5IDYuOTYgNjYuOTYgNy4wODFjMTMuODE0LjIyNyAyMi43MDYgNy4yNSAyNy43MzIgMTMuMTAxIDUuNDc5IDYuMzc3IDguMTY1IDEzLjQxMSA4LjM4NiAxNS43NTkuMTY1IDEuNzQ2LTEuMDg4IDIuMDk1LTEuMzQxIDIuMTQ3bC0uNTc2LjAxM2MtNi4zNzUtMS4wMjEtMTAuNDY1LS4zMTItMTIuMTU2IDIuMTA0LTMuNjM5IDUuMjAxIDMuNDA2IDE3LjgzNCA2LjQxNCAyMy4yMjkuNzY4IDEuMzc2IDEuMzIyIDIuMzcxIDEuNTc2IDIuOTg1Ljk4OCAyLjM5NiAyLjI3NyA0LjAwNiAzLjMxMiA1LjMuOTExIDEuMTM4IDEuNyAyLjEyNSAxLjk4MiAzLjI4My4xMzEuMjMgMS45OSAyLjk4IDEzLjAyMS43MDMgMi43NjUtLjU3IDQuNDIzLS4wODMgNC45MyAxLjQ1Ljk5NyAzLjAxNS00LjU5NyA2LjUzMi03LjY5NCA3Ljk3LTIuNzc1IDEuMjktNy4yMDQgMi4xMDYtMTEuMDM2IDIuMTA2em0tNC42OTYtNC4wMjFjLjM1LjM1MyAyLjEwMS45NjIgNS43MjcuODA2IDMuMjI0LS4xMzggNi42MjQtLjgzOSA4LjY2NC0xLjc4NiAyLjYwOS0xLjIxMiA0LjM1MS0yLjU2NyA1LjI1My0zLjQ5MmwtLjUuMDkyYy03LjA1MyAxLjQ1Ni0xMi4wNDIgMS4yNjItMTQuODI4LS41NzdhNi4xNjIgNi4xNjIgMCAwMS0uNTQtLjQwMWMtLjMwMi4xMTktLjU4MS4xOTctLjc4LjI1My0xLjU4LjQ0My0zLjIxNC45MDItMi45OTYgNS4xMDV6bS00NS41NjIgOC45MTVjLTEuNzUyIDAtMy41OTYtLjIzOS01LjQ3OS0uNzEtMS45NTEtLjQ4OC01LjI0LTEuOTU3LTUuMTktNC4zNy4wNTctMi43MDcgMy45OTQtMy41MTkgNS40NzYtMy44MjQgNS4zNTQtMS4xMDMgNS43MDMtMS41NDUgNy4zNzYtMy42Ny40ODgtLjYxOSAxLjA5NS0xLjM5IDEuOTIzLTIuMzE0IDEuMjI5LTEuMzc2IDIuNTcyLTIuMDczIDMuOTkyLTIuMDczLjk4OSAwIDEuOC4zMzUgMi4zMzYuNTU4IDEuNzA4LjcwOCAzLjEzMyAyLjQyIDMuNzE5IDQuNDY3LjUyOSAxLjg0Ny4yNzYgMy42MjUtLjcxIDUuMDA2LTMuMjM3IDQuNTMzLTcuODg2IDYuOTMtMTMuNDQzIDYuOTN6bS03LjIyMi00Ljk0M2MuNDgxLjM3MiAxLjQ0NS44NjkgMi41MTggMS4xMzcgMS42MzEuNDA4IDMuMjEzLjYxNSA0LjcwNS42MTUgNC41NDYgMCA4LjE5Ni0xLjg4MiAxMC44NDctNS41OTQuNTUzLS43NzQuMzg3LTEuNzU3LjIzOS0yLjI3NC0uMzEtMS4wODMtMS4wOC0yLjA2OC0xLjg3My0yLjM5Ny0uNDMtLjE3OC0uNzg3LS4zMTQtMS4xMTUtLjMxNC0uMTc2IDAtLjcxMiAwLTEuNjE0IDEuMDA5YTQxLjE0NiA0MS4xNDYgMCAwMC0xLjc5NCAyLjE2MmMtMi4wODQgMi42NDYtMy4wMzkgMy41NDQtOS4yMzkgNC44MjEtMS41MTMuMzEtMi4yODkuNjI2LTIuNjc0LjgzNXptMTIuMjY5LTcuMzZhMS41OTYgMS41OTYgMCAwMS0xLjU3NS0xLjM1NCA4LjIxOCA4LjIxOCAwIDAxLS4wOC0uNzk5Yy00LjA2NC0uMDc2LTcuOTg1LTEuODItMTAuOTYyLTQuOTI2LTMuNzY0LTMuOTI3LTUuNDc3LTkuMzY4LTQuNjk5LTE0LjkyNy44NDUtNi4wMzcuNTI5LTExLjM2Ni4zNTktMTQuMjI5LS4wNDctLjc5Ni0uMDgxLTEuMzcxLS4wNzktMS43NjkuMDAzLS41MDUuMDEzLTEuODQ0IDQuNDg5LTQuMTEzIDEuNTkyLS44MDcgNC43ODQtMi4yMTUgOC4yNzEtMi41NzYgNS43NzctLjU5NyA5LjU4NSAxLjk3NiAxMC43MjUgNy4yNDYgMy4wNzcgMTQuMjI4LjI0NCAyMC41MjEtMS44MjUgMjUuMTE3LS4zODUuODU2LS43NDkgMS42NjQtMS4wNCAyLjQ0N2wtLjI1Ny42OWMtMS4wOTMgMi45MzEtMi4wMzggNS40NjMtMS43NDggNy4zNTRhMS41OTUgMS41OTUgMCAwMS0xLjMzNSAxLjgxOWwtLjI0NC4wMnpNNDIuNDY0IDQyLjI2bC4wNjIgMS4xMzljLjE3NiAyLjk3NC41MDQgOC41MDgtLjM4NCAxNC44Ni0uNjQxIDQuNTg1Ljc1OSA5LjA2IDMuODQzIDEyLjI3NiAyLjQzNyAyLjU0MiA1LjY0NCAzLjk0NSA4Ljk0IDMuOTQ1aC4wNjhjLjM2OS0xLjU1NS45ODItMy4xOTcgMS42NDItNC45NjZsLjI1NS0uNjg2Yy4zMjktLjg4NC43MTQtMS43NCAxLjEyMi0yLjY0NiAxLjk5MS00LjQyNCA0LjQ3LTkuOTMxIDEuNjE1LTIzLjEzMi0uNTY1LTIuNjE1LTEuOTM2LTQuMTI4LTQuMTg5LTQuNjI3LTQuNjI4LTEuMDIyLTExLjUyNSAyLjQ1OS0xMi45NzQgMy44Mzd6bTkuNjMtLjY3N2MtLjA4LjU2NCAxLjAzMyAyLjA3IDIuNDg1IDIuMjcxIDEuNDQ5LjIwMyAyLjY4OS0uOTc1IDIuNzY4LTEuNTM5LjA3OS0uNTY0LTEuMDMzLTEuMTg2LTIuNDg1LTEuMzg4LTEuNDUxLS4yMDItMi42OTEuMDkyLTIuNzY4LjY1NnptMi44MTggMi44MjZsLS40MDctLjAyOGMtLjktLjEyNS0xLjgxLS42OTItMi40MzMtMS41MTgtLjIxOS0uMjktLjU3Ni0uODUyLS41MDUtMS4zNTQuMTAxLS43MzYuOTk5LTEuMTc3IDIuNC0xLjE3Ny4zMTMgMCAuNjM5LjAyMy45NjcuMDY5Ljc2Ni4xMDYgMS40NzcuMzI3IDIuMDAyLjYyLjkxLjUwOC45NzcgMS4wNzUuOTM2IDEuMzY4LS4xMTIuODEzLTEuNDA1IDIuMDItMi45NiAyLjAyem0tMi4yODktMi43MzJjLjA0NS4zNDguOTA3IDEuNDk2IDIuMDI5IDEuNjUxbC4yNjEuMDE4YzEuMDM2IDAgMS44MS0uODE1IDEuOTAxLTEuMDgyLS4wOTYtLjE4Mi0uNzYyLS42MzQtMi4wMjUtLjgxYTUuODIzIDUuODIzIDAgMDAtLjgyMS0uMDU5Yy0uODEyIDAtMS4yNDMuMTgzLTEuMzQ1LjI4MnptNDMuNjA1LTEuMjQ1Yy4wNzkuNTY0LTEuMDMzIDIuMDctMi40ODQgMi4yNzItMS40NS4yMDItMi42OTEtLjk3NS0yLjc3MS0xLjUzOS0uMDc2LS41NjQgMS4wMzYtMS4xODcgMi40ODYtMS4zODggMS40NS0uMjAzIDIuNjg5LjA5MiAyLjc2OS42NTV6bS0yLjgxOSAyLjU2Yy0xLjM5NiAwLTIuNjAxLTEuMDg2LTIuNy0xLjc5MS0uMTE1LS44NDYgMS4yNzgtMS40ODkgMi43MTItMS42ODguMzE2LS4wNDQuNjI5LS4wNjYuOTMtLjA2NiAxLjIzOCAwIDIuMDU4LjM2MyAyLjE0Ljk0OS4wNTMuMzc5LS4yMzguOTY0LS43MzkgMS40OTItLjMzMS4zNDctMS4wMjYuOTQ4LTEuOTczIDEuMDc5bC0uMzcuMDI1em0uOTQzLTMuMDEzYy0uMjc2IDAtLjU2NC4wMjEtLjg1Ni4wNjEtMS40NDEuMjAxLTIuMzAxLjc3OS0yLjI1OSAxLjA4OS4wNDguMzQxLjk2OCAxLjMzMiAyLjE3MyAxLjMzMmwuMjk3LS4wMjFjLjc4Ny0uMTA5IDEuMzc4LS42MjMgMS42Ni0uOTE5LjQ0My0uNDY1LjYxOS0uOTAzLjU5OC0xLjA1Mi0uMDI4LS4xOTgtLjU2LS40OS0xLjYxMy0uNDl6bTMuOTY1IDMyLjg0M2ExLjU5NCAxLjU5NCAwIDAxLTEuMzI0LTIuNDgzYzMuMzk4LTUuMDc1IDIuNzc2LTEwLjI1IDIuMTc1LTE1LjI1NS0uMjU3LTIuMTMyLS41MjEtNC4zMzctLjQ1My02LjQ1My4wNy0yLjE3Ny4zNDctMy45NzMuNjE0LTUuNzEuMzE3LTIuMDU4LjYxNy00LjAwMi40OTMtNi4zMWExLjU5NSAxLjU5NSAwIDExMy4xODYtLjE3MmMuMTQyIDIuNjM4LS4xOTcgNC44MzgtLjUyNSA2Ljk2Ny0uMjUzIDEuNjQzLS41MTUgMy4zNDItLjU3OCA1LjMyNy0uMDYxIDEuODc0LjE3OCAzLjg2NC40MzEgNS45Ny42NCA1LjMyMiAxLjM2NSAxMS4zNTQtMi42OTEgMTcuNDExYTEuNTk2IDEuNTk2IDAgMDEtMS4zMjguNzA4eiIvPjwvc3ZnPg==", "data:image/svg+xml;base64,PHN2ZyAgIHZpZXdCb3g9IjAgMCAxMjggMTI4IiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gIDxwYXRoICAgICBkPSJNIDYzLjk5MjU3OSw3Mi41MjEzMjUgNDEuNTUzNzMyLDYwLjY2MDMyMSAyLjYwMzQyMTEsNDAuMDc0MDU4IGMgLTAuMDM1NTU3LC0wLjAzNTU1IC0wLjEwNjY2MzcsLTAuMDM1NTUgLTAuMTQyMjE3NCwtMC4wMzU1NSAtMS40MjIxOTEzLC0wLjY3NTUyOCAtMi44Nzk5MzkyNywwLjc0NjY0MSAtMi4zNDY2MTUyLDIuMTY4ODYzIGwgMTkuODQ2Njk2NSw1MC42MTkzODMgMC4wMDM1LDAuMDEwOSBjIDAuMDIxMzQsMC4wNDk5NCAwLjAzOTEyLDAuMDk5NDQgMC4wNjA0NiwwLjE0OTMzNCAwLjgxNDE4OSwxLjg4Nzk1NiAyLjU5MTkzOCwzLjA1NCA0LjUyNjE0MywzLjUxMjY1NyAwLjE2MzUzOCwwLjAzNTg3IDAuMjgwNTI3LDAuMDY3ODIgMC40NzY5MTcsMC4xMDcwNzMgMC4xOTU0NTEsMC4wNDM1MSAwLjQ2ODgxLDAuMTAyODIgMC43MDM0NzEsMC4xMjA3NDUgMC4wMzkxMiwwLjAwMzMgMC4wNzQ2NywwLjAwMzMgMC4xMTM3ODksMC4wMDY1IGggMC4wMjg0NiBjIDAuMDI4NDEsMC4wMDQ0IDAuMDU2ODcsMC4wMDQ0IDAuMDg1MzMsMC4wMDc2IGggMC4wMzkwOCBjIDAuMDI0OTEsMC4wMDMzIDAuMDUzMzMsMC4wMDMzIDAuMDc4MjQsMC4wMDMzIGggMC4wNDYyMSBjIDAuMDI4NDYsMC4wMDQ0IDAuMDU2ODcsMC4wMDQ0IDAuMDg1MzMsMC4wMDQ0IHYgMCBjIDI1LjEzNTIzMiwyLjc0MDQxNSA1MC40OTM1NjIsMi43NDA0MTUgNzUuNjI4NzU1LDAgdiAwIGMgMC4zMDIwNywwIDAuNTk3MzIsLTAuMDE0NSAwLjg4MTQ3LC0wLjA0MjYzIDAuMDkyNiwtMC4wMTA5IDAuMTgxMzMsLTAuMDIxMzcgMC4yNzA1MSwtMC4wMzE5NSAwLjAxMDcsLTAuMDA0NCAwLjAyNDcsLTAuMDA0NCAwLjAzNTQsLTAuMDA3NiAwLjA2MDYsLTAuMDA3NiAwLjEyMDc0LC0wLjAxNzg4IDAuMTgxMzMsLTAuMDI4NTcgMC4wODg3LC0wLjAxMDkgMC4xNzc5MSwtMC4wMjgxMyAwLjI2NjY2LC0wLjA0NjEyIDAuMTc3OTEsLTAuMDM5MjUgMC4yNTg1NSwtMC4wNjczOCAwLjUwMDA0LC0wLjE1MDYgMC4yNDEwNiwtMC4wODI3NiAwLjY0MTY5LC0wLjIyNzg0IDAuODkyMTQsLTAuMzQ4NTg1IDAuMjUwODcsLTAuMTIwNzQ2IDAuNDI0NTIsLTAuMjM2NzkyIDAuNjM0NDQsLTAuMzY4MjAxIDAuMjU5NCwtMC4xNjM4MzcgMC41MDY0NCwtMC4zMzEwODYgMC43NTY4OSwtMC41MTg4MTIgMC4xMDc5NCwtMC4wODI3NiAwLjE4MTc1LC0wLjEzNTY4MyAwLjI1OTgzLC0wLjIxMDM1MSBsIC0wLjA0MjcsLTAuMDI0NzUgeiIgICAgIGZpbGw9IiNmZjRiNGIiICAgICBpZD0icGF0aDE0IiAgICAgc3R5bGU9InN0cm9rZS13aWR0aDowLjQyNjY1NyIgLz4gIDxwYXRoICAgICBkPSJtIDEyNS40NDYwNiw0MC4wNzQ1NyBoIC0wLjAzNTQgTCA4Ni40NDU3ODUsNjAuNjYwODM0IDEwOC4xMDU4Niw5Mi45MTk3NzYgMTI3LjkwMjcyLDQyLjIwNzg1NSB2IC0wLjA3MTA5IGMgMC40OTc5MSwtMS40OTMzNDYgLTEuMDMwOCwtMi44NDQzOTEgLTIuNDU2NjgsLTIuMDYyMjA1IiAgICAgZmlsbD0iIzdkMzUzYiIgICAgIGlkPSJwYXRoMTYiICAgICBzdHlsZT0ic3Ryb2tlLXdpZHRoOjAuNDI2NjU3IiAvPiAgPHBhdGggICAgIGQ9Im0gNjYuMDY5MTE3LDMwLjI4NjA1MyBjIC0wLjk5NTgxNiwtMS40NTQxOTEgLTMuMTY0NTEyLC0xLjQ1NDE5MSAtNC4xMjQ0ODgsMCBMIDQxLjU1MzgxNyw2MC42NjA1NzIgNjMuOTkyNTc5LDcyLjUyMTc2MSAxMDYuNTE2MTYsOTQuOTk1NDU4IGMgMC4yNjcwOSwtMC4yNjE1MzIgMC40ODEyNywtMC41MTYyNDkgMC43MDc0LC0wLjc4NTQ2OCAwLjMxOTk5LC0wLjM5NDY2NCAwLjYxODY1LC0wLjgxNzQ4MSAwLjg4MTksLTEuMjkwNjM5IEwgODYuNDQ1Mzc5LDYwLjY2MDU3MiBaIiAgICAgZmlsbD0iI2JkNDA0MyIgICAgIGlkPSJwYXRoMTgiICAgICBzdHlsZT0ic3Ryb2tlLXdpZHRoOjAuNDI2NjU3IiAvPjwvc3ZnPg=="],
          title: "PostgreSQL + Streamlit",
          desc: "Persistência relacional e dashboard analítico ao vivo"
        }
      ],
      en: [
        {
          step: "01 • INGESTION",
          idleStatus: "● TOPIC OK",
          activeStatus: "⚡ KAFKA STREAMING",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNODYuNzU4IDcwLjg5Yy00Ljk5MiAwLTkuNDY1IDIuMjA4LTEyLjUyOCA1LjY4bC03Ljg1MS01LjU0N2EyMS4yNzUgMjEuMjc1IDAgMDAxLjMxMi03LjMyYzAtMi41MzEtLjQ2LTQuOTUtMS4yNy03LjIwM2w3LjgzNy01LjQ4OGMzLjA2MiAzLjQ1NyA3LjUyMyA1LjY1MiAxMi41IDUuNjUyIDkuMjA3IDAgMTYuNzAzLTcuNDggMTYuNzAzLTE2LjY3MiAwLTkuMTk1LTcuNDk2LTE2LjY3Mi0xNi43MDMtMTYuNjcyLTkuMjExIDAtMTYuNzA3IDcuNDc3LTE2LjcwNyAxNi42NzIgMCAxLjY0NS4yNSAzLjIzLjY5OSA0LjczNWwtNy44NCA1LjQ4OGEyMS41NzggMjEuNTc4IDAgMDAtMTMuMzYtNy43NDZ2LTkuNDNjNy41NjctMS41ODYgMTMuMjctOC4yOTMgMTMuMjctMTYuMzEyQzYyLjgyIDcuNTMgNTUuMzI0LjA1NSA0Ni4xMTcuMDU1Yy05LjIxIDAtMTYuNzA3IDcuNDc2LTE2LjcwNyAxNi42NzIgMCA3LjkxIDUuNTU1IDE0LjUzOSAxMi45NjkgMTYuMjM4djkuNTQ3Yy0xMC4xMTcgMS43NzMtMTcuODQgMTAuNTktMTcuODQgMjEuMTkxIDAgMTAuNjUyIDcuNzk3IDE5LjUgMTcuOTkyIDIxLjIxMVY5NWMtNy40OTIgMS42NC0xMy4xMiA4LjMwOS0xMy4xMiAxNi4yNzMgMCA5LjE5NiA3LjQ5NSAxNi42NzIgMTYuNzA2IDE2LjY3MiA5LjIwNyAwIDE2LjcwMy03LjQ3NiAxNi43MDMtMTYuNjcyIDAtNy45NjQtNS42MjktMTQuNjMyLTEzLjExNy0xNi4yNzNWODQuOTE0YTIxLjU5MiAyMS41OTIgMCAwMDEzLjEzMy03LjYyNWw3LjkwMiA1LjU4NmExNi40NSAxNi40NSAwIDAwLS42ODcgNC42ODhjMCA5LjE5NSA3LjQ5NiAxNi42NzEgMTYuNzA3IDE2LjY3MSA5LjIwNyAwIDE2LjcwMy03LjQ3NiAxNi43MDMtMTYuNjcxIDAtOS4xOTYtNy40OTYtMTYuNjcyLTE2LjcwMy0xNi42NzJ6bTAtMzguOTg0YzQuNDY1IDAgOC4wOTcgMy42MyA4LjA5NyA4LjA4NiAwIDQuNDUzLTMuNjMyIDguMDgyLTguMDk3IDguMDgyLTQuNDY5IDAtOC4xMDItMy42MjktOC4xMDItOC4wODIgMC00LjQ1NyAzLjYzMy04LjA4NiA4LjEwMi04LjA4NnptLTQ4Ljc0Mi0xNS4xOGMwLTQuNDU2IDMuNjMyLTguMDgxIDguMTAxLTguMDgxIDQuNDY1IDAgOC4wOTggMy42MjUgOC4wOTggOC4wODIgMCA0LjQ1Ny0zLjYzMyA4LjA4Mi04LjA5OCA4LjA4Mi00LjQ2OSAwLTguMTAxLTMuNjI1LTguMTAxLTguMDgyem0xNi4xOTkgOTQuNTQ3YzAgNC40NTctMy42MzMgOC4wODItOC4wOTggOC4wODItNC40NjkgMC04LjEwMS0zLjYyNS04LjEwMS04LjA4MiAwLTQuNDU3IDMuNjMyLTguMDgyIDguMTAxLTguMDgyIDQuNDY1IDAgOC4wOTggMy42MjUgOC4wOTggOC4wODJ6bS04LjEwMi0zNi4yOTZjLTYuMjI2IDAtMTEuMjkzLTUuMDU5LTExLjI5My0xMS4yNzQgMC02LjIxOSA1LjA2Ny0xMS4yNzcgMTEuMjkzLTExLjI3NyA2LjIzIDAgMTEuMjk3IDUuMDU4IDExLjI5NyAxMS4yNzcgMCA2LjIxNS01LjA2NiAxMS4yNzQtMTEuMjk3IDExLjI3NHptNDAuNjQ1IDIwLjY2OGMtNC40NjkgMC04LjEwMi0zLjYyNS04LjEwMi04LjA4MiAwLTQuNDU4IDMuNjMzLTguMDgzIDguMTAyLTguMDgzIDQuNDY1IDAgOC4wOTcgMy42MjUgOC4wOTcgOC4wODIgMCA0LjQ1OC0zLjYzMiA4LjA4My04LjA5NyA4LjA4M3ptMCAwIiBmaWxsPSIjMjJEM0VFIi8+PC9zdmc+DQo="],
          title: "Apache Kafka",
          desc: "Real-time e-commerce order event ingestion"
        },
        {
          step: "02 • ORCHESTRATION",
          idleStatus: "● DAG #25 OK",
          activeStatus: "⚡ RUNNING DAG",
          icons: ["data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Im0yLjU0NDEgMTI3IDYwLjgwOS02Mi4zMzJhMS4xMjQgMS4xMjQgMCAwIDAgMC4xMzU5LTEuNDM2OGMtMy42OTc3LTUuMTYyNS0xMC41MjEtNi4wNTc4LTEzLjA1LTkuNTI2OC03LjQ5MDMtMTAuMjc1LTkuMzkwOS0xNi4wOTItMTIuNjEtMTUuNzMxYTAuOTgzNzQgMC45ODM3NCAwIDAgMC0wLjU4NDY0IDAuMzA4NWwtMjEuOTY2IDIyLjUxOGMtMTIuNjM4IDEyLjk0NC0xNC40NTQgNDEuNDc1LTE0Ljc4MiA2NS4zNjdhMS4xOTA4IDEuMTkwOCAwIDAgMCAyLjA0NzMgMC44MzI3M3oiIGZpbGw9IiMwMTdjZWUiLz4NCjxwYXRoIGQ9Im0xMjYuOTkgMTI1LjQ2LTYyLjMzMi02MC44MTNhMS4xMjQgMS4xMjQgMCAwIDAtMS40Mzg5LTAuMTM1OWMtNS4xNjI1IDMuNjk5OC02LjA1NzggMTAuNTIxLTkuNTI2OCAxMy4wNS0xMC4yNzUgNy40OTAzLTE2LjA5MiA5LjM5MDktMTUuNzMxIDEyLjYxYTAuOTgzNzQgMC45ODM3NCAwIDAgMCAwLjMwODUgMC41ODI0OGwyMi41MTggMjEuOTY2YzEyLjk0NCAxMi42MzggNDEuNDc1IDE0LjQ1NCA2NS4zNjcgMTQuNzgyYTEuMTkwOCAxLjE5MDggMCAwIDAgMC44MzQ4OS0yLjA0MDh6IiBmaWxsPSIjMDBhZDQ2Ii8+DQo8cGF0aCBkPSJtNjAuNzkyIDExMi43MmMtNy4wNzYtNi45MDM1LTEwLjM1NS0yMC41NTkgMy4yMDU4LTQ4LjcxOS0yMi4wNDYgOS44NTI1LTI5Ljc3MSAyMi44MDMtMjUuOTcyIDI2LjUxMXoiIGZpbGw9IiMwNGQ2NTkiLz4NCjxwYXRoIGQ9Im0xMjUuNDUgMS4wMTEzLTYwLjgwNyA2Mi4zMzJhMS4xMjE4IDEuMTIxOCAwIDAgMC0wLjEzNTkgMS40MzY4YzMuNjk5OCA1LjE2MjUgMTAuNTE5IDYuMDU3OCAxMy4wNSA5LjUyNjggNy40OTAzIDEwLjI3NSA5LjM5MyAxNi4wOTIgMTIuNjEgMTUuNzMxYTAuOTc5NDMgMC45Nzk0MyAwIDAgMCAwLjU4NDY0LTAuMzA4NWwyMS45NjYtMjIuNTE4YzEyLjYzOC0xMi45NDQgMTQuNDU0LTQxLjQ3NSAxNC43ODItNjUuMzY3YTEuMTkzIDEuMTkzIDAgMCAwLTIuMDQ5NS0wLjgzMjczeiIgZmlsbD0iIzAwYzdkNCIvPg0KPHBhdGggZD0ibTExMi43MyA2Ny4yMTFjLTYuOTAzNSA3LjA3Ni0yMC41NTkgMTAuMzU1LTQ4LjcyMS0zLjIwNTggOS44NTI1IDIyLjA0NiAyMi44MDMgMjkuNzcxIDI2LjUxMSAyNS45NzJ6IiBmaWxsPSIjMTFlMWVlIi8+DQo8cGF0aCBkPSJtMS4wMDE3IDIuNTQ5NSA2Mi4zMzIgNjAuODA3YTEuMTI0IDEuMTI0IDAgMCAwIDEuNDM2OCAwLjEzNTljNS4xNjI1LTMuNjk5OCA2LjA1NzgtMTAuNTIxIDkuNTI2OC0xMy4wNSAxMC4yNzUtNy40OTAzIDE2LjA5Mi05LjM5MDkgMTUuNzMxLTEyLjYxYTAuOTkwMjIgMC45OTAyMiAwIDAgMC0wLjMwODUtMC41ODQ2M2wtMjIuNTE4LTIxLjk2NmMtMTIuOTQ0LTEyLjYzOC00MS40NzUtMTQuNDU0LTY1LjM2Ny0xNC43ODJhMS4xOTA4IDEuMTkwOCAwIDAgMC0wLjgzMjczIDIuMDQ5NXoiIGZpbGw9IiNlNDM5MjEiLz4NCjxwYXRoIGQ9Im02Ny4yMTIgMTUuMjg0YzcuMDc2IDYuOTAzNSAxMC4zNTUgMjAuNTU5LTMuMjA1OCA0OC43MjEgMjIuMDQ2LTkuODUyNSAyOS43NzEtMjIuODA1IDI1Ljk3Mi0yNi41MTF6IiBmaWxsPSIjZmY3NTU3Ii8+DQo8cGF0aCBkPSJtMTUuMjc5IDYwLjhjNi45MDM1LTcuMDc2IDIwLjU1OS0xMC4zNTUgNDguNzIxIDMuMjA1OC05Ljg1MjUtMjIuMDQ2LTIyLjgwMy0yOS43NzEtMjYuNTExLTI1Ljk3MnoiIGZpbGw9IiMwY2I2ZmYiLz4NCjxjaXJjbGUgY3g9IjY0LjAwOSIgY3k9IjYzLjk5NSIgcj0iMi43MTgyIiBmaWxsPSIjNGE0ODQ4Ii8+DQo8L3N2Zz4="],
          title: "Apache Airflow",
          desc: "Automated workflow scheduling and monitoring"
        },
        {
          step: "03 • STORAGE & VIEW",
          idleStatus: "● 2,082 ROWS",
          activeStatus: "⚡ SYNCING DASHBOARD",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNOTMuODA5IDkyLjExMmMuNzg1LTYuNTMzLjU1LTcuNDkyIDUuNDE2LTYuNDMzbDEuMjM1LjEwOGMzLjc0Mi4xNyA4LjYzNy0uNjAyIDExLjUxMy0xLjkzOCA2LjE5MS0yLjg3MyA5Ljg2MS03LjY2OCAzLjc1OC02LjQwOS0xMy45MjQgMi44NzMtMTQuODgxLTEuODQyLTE0Ljg4MS0xLjg0MiAxNC43MDMtMjEuODE1IDIwLjg0OS00OS41MDggMTUuNTQzLTU2LjI4Ny0xNC40Ny0xOC40ODktMzkuNTE3LTkuNzQ2LTM5LjkzNi05LjUybC0uMTM0LjAyNWMtMi43NTEtLjU3MS01LjgzLS45MTItOS4yODktLjk2OC02LjMwMS0uMTA0LTExLjA4MiAxLjY1Mi0xNC43MDkgNC40MDIgMCAwLTQ0LjY4My0xOC40MDktNDIuNjA0IDIzLjE1MS40NDIgOC44NDEgMTIuNjcyIDY2Ljg5OCAyNy4yNiA0OS4zNjIgNS4zMzItNi40MTIgMTAuNDg0LTExLjgzNCAxMC40ODQtMTEuODM0IDIuNTU4IDEuNjk5IDUuNjIyIDIuNTY3IDguODM0IDIuMjU1bC4yNDktLjIxMmMtLjA3OC43OTYtLjA0NCAxLjU3NS4wOTkgMi40OTctMy43NTcgNC4xOTktMi42NTMgNC45MzYtMTAuMTY2IDYuNDgyLTcuNjAyIDEuNTY2LTMuMTM2IDQuMzU1LS4yMjEgNS4wODQgMy41MzUuODg0IDExLjcxMiAyLjEzNiAxNy4yMzgtNS41OThsLS4yMi44ODJjMS40NzQgMS4xOCAxLjM3NSA4LjQ3NyAxLjU4MyAxMy42OS4yMDkgNS4yMTQuNTU4IDEwLjA3OSAxLjYyMSAxMi45NDggMS4wNjMgMi44NjggMi4zMTcgMTAuMjU2IDEyLjE5MSA4LjE0IDguMjUyLTEuNzY0IDE0LjU2MS00LjMwOSAxNS4xMzYtMjcuOTg1Ii8+PHBhdGggZD0iTTc1LjQ1OCAxMjUuMjU2Yy00LjM2NyAwLTcuMjExLTEuNjg5LTguOTM4LTMuMzItMi42MDctMi40Ni0zLjY0MS01LjYyOS00LjI1OS03LjUyMmwtLjI2Ny0uNzljLTEuMjQ0LTMuMzU4LTEuNjY2LTguMTkzLTEuOTE2LTE0LjQxOS0uMDM4LS45MzUtLjA2NC0xLjg5OC0uMDkzLTIuOTE5LS4wMjEtLjc0Ny0uMDQ3LTEuNjg0LS4wODUtMi42NjRhMTguOCAxOC44IDAgMDEtNC45NjIgMS41NjhjLTMuMDc5LjUyNi02LjM4OS4zNTYtOS44NC0uNTA3LTIuNDM1LS42MDktNC45NjUtMS44NzEtNi40MDctMy44Mi00LjIwMyAzLjY4MS04LjIxMiAzLjE4Mi0xMC4zOTYgMi40NTMtMy44NTMtMS4yODUtNy4zMDEtNC44OTYtMTAuNTQyLTExLjAzNy0yLjMwOS00LjM3NS00LjU0Mi0xMC4wNzUtNi42MzgtMTYuOTQzLTMuNjUtMTEuOTYtNS45NjktMjQuNTU3LTYuMTc1LTI4LjY5M0M0LjI5MiAyMy42OTggNy43NzcgMTQuNDQgMTUuMjk2IDkuMTI5IDI3LjE1Ny43NTEgNDUuMTI4IDUuNjc4IDUxLjY4IDcuOTE1YzQuNDAyLTIuNjUzIDkuNTgxLTMuOTQ0IDE1LjQzMy0zLjg1MSAzLjE0My4wNTEgNi4xMzYuMzI3IDguOTE2LjgyMyAyLjktLjkxMiA4LjYyOC0yLjIyMSAxNS4xODUtMi4xMzkgMTIuMDgxLjE0NCAyMi4wOTIgNC44NTIgMjguOTQ5IDEzLjYxNSA0Ljg5NCA2LjI1MiAyLjQ3NCAxOS4zODEuNTk3IDI2LjY1MS0yLjY0MiAxMC4yMjYtNy4yNzEgMjEuMTAyLTEyLjk1NyAzMC41NyAxLjU0NC4wMTEgMy43ODEtLjE3NCA2Ljk2MS0uODMxIDYuMjc0LTEuMjk1IDguMTA5IDIuMDY5IDguNjA3IDMuNTc1IDEuOTk1IDYuMDQyLTYuNjc3IDEwLjYwOC05LjM4MiAxMS44NjQtMy40NjYgMS42MDktOS4xMTcgMi41ODktMTMuNzQ1IDIuMzc3bC0uMjAyLS4wMTMtMS4yMTYtLjEwNy0uMTIgMS4wMTQtLjExNi45OTFjLS4zMTEgMTEuOTk5LTIuMDI1IDE5LjU5OC01LjU1MiAyNC42MTktMy42OTcgNS4yNjQtOC44MzUgNi43MzktMTMuMzYxIDcuNzA5LTEuNTQ0LjMzLTIuOTQ3LjQ3NC00LjIxOS40NzR6bS05LjE5LTQzLjY3MWMyLjgxOSAyLjI1NiAzLjA2NiA2LjUwMSAzLjI4NyAxNC40MzQuMDI4Ljk5LjA1NCAxLjkyNy4wODkgMi44MDIuMTA2IDIuNjUuMzU1IDguODU1IDEuMzI3IDExLjQ3Ny4xMzcuMzcxLjI2Ljc0Ny4zOSAxLjE0NiAxLjA4MyAzLjMxNiAxLjYyNiA0Ljk3OSA2LjMwOSAzLjk3OCAzLjkzMS0uODQzIDUuOTUyLTEuNTk5IDcuNTM0LTMuODUxIDIuMjk5LTMuMjc0IDMuNTg1LTkuODYgMy44MjEtMTkuNTc1bDQuNzgzLjExNi00Ljc1LS41Ny4xNC0xLjE4NmMuNDU1LTMuOTEuNzgzLTYuNzM0IDMuMzk2LTguNjAyIDIuMDk3LTEuNDk4IDQuNDg2LTEuMzUzIDYuMzg5LTEuMDEtMi4wOTEtMS41OC0yLjY2OS0zLjQzMy0yLjgyMy00LjE5M2wtLjM5OS0xLjk2NSAxLjEyMS0xLjY2M2M2LjQ1Ny05LjU4IDExLjc4MS0yMS4zNTQgMTQuNjA5LTMyLjMwNCAyLjkwNi0xMS4yNTEgMi4wMi0xNy4yMjYgMS4xMzQtMTguMzU2LTExLjcyOS0xNC45ODctMzIuMDY4LTguNzk5LTM0LjE5Mi04LjA5N2wtLjM1OS4xOTQtMS44LjMzNS0uOTIyLS4xOTFjLTIuNTQyLS41MjgtNS4zNjYtLjgyLTguMzkzLS44NjktNC43NTYtLjA4LTguNTkzIDEuMDQ0LTExLjczOSAzLjQzMWwtMi4xODMgMS42NTUtMi41MzMtMS4wNDNjLTUuNDEyLTIuMjEzLTIxLjMwOC02LjY2Mi0yOS42OTYtLjcyMS00LjY1NiAzLjI5OC02Ljc3NyA5Ljc2LTYuMzA1IDE5LjIwNy4xNTYgMy4xMTkgMi4yNzUgMTQuOTI2IDUuNzcxIDI2LjM3NyA0LjgzMSAxNS44MjUgOS4yMjEgMjEuMDgyIDExLjA1NCAyMS42OTMuMzIuMTA4IDEuMTUtLjUzNyAxLjk3Ni0xLjUyOWEyNzAuNzA4IDI3MC43MDggMCAwMTEwLjY5NC0xMi4wN2wyLjc3LTIuOTE1IDMuMzQ5IDIuMjI1YzEuMzUuODk3IDIuODM5IDEuNDA2IDQuMzY4IDEuNTAybDcuOTg3LTYuODEyLTEuMTU3IDExLjgwOGMtLjAyNi4yNjUtLjAzOS42MjYuMDY1IDEuMjk2bC4zNDggMi4yMzgtMS41MSAxLjY4OC0uMTc0LjE5NiA0LjM4OCAyLjAyNSAxLjgzNi0yLjMwMXoiLz48cGF0aCBmaWxsPSIjMzM2NzkxIiBkPSJNMTE1LjczMSA3Ny40NGMtMTMuOTI1IDIuODczLTE0Ljg4Mi0xLjg0Mi0xNC44ODItMS44NDIgMTQuNzAzLTIxLjgxNiAyMC44NDktNDkuNTEgMTUuNTQ1LTU2LjI4N0MxMDEuOTI0LjgyMyA3Ni44NzUgOS41NjYgNzYuNDU3IDkuNzkzbC0uMTM1LjAyNGMtMi43NTEtLjU3MS01LjgzLS45MTEtOS4yOTEtLjk2Ny02LjMwMS0uMTAzLTExLjA4IDEuNjUyLTE0LjcwNyA0LjQwMiAwIDAtNDQuNjg0LTE4LjQwOC00Mi42MDYgMjMuMTUxLjQ0MiA4Ljg0MiAxMi42NzIgNjYuODk5IDI3LjI2IDQ5LjM2MyA1LjMzMi02LjQxMiAxMC40ODMtMTEuODM0IDEwLjQ4My0xMS44MzQgMi41NTkgMS42OTkgNS42MjIgMi41NjcgOC44MzMgMi4yNTVsLjI1LS4yMTJjLS4wNzguNzk2LS4wNDIgMS41NzUuMSAyLjQ5Ny0zLjc1OCA0LjE5OS0yLjY1NCA0LjkzNi0xMC4xNjcgNi40ODItNy42MDIgMS41NjYtMy4xMzYgNC4zNTUtLjIyIDUuMDg0IDMuNTM0Ljg4NCAxMS43MTIgMi4xMzYgMTcuMjM3LTUuNTk4bC0uMjIxLjg4MmMxLjQ3MyAxLjE4IDIuNTA3IDcuNjcyIDIuMzM0IDEzLjU1Ny0uMTc0IDUuODg1LS4yOSA5LjkyNi44NzEgMTMuMDgyIDEuMTYgMy4xNTYgMi4zMTYgMTAuMjU2IDEyLjE5MiA4LjE0IDguMjUyLTEuNzY4IDEyLjUyOC02LjM1MSAxMy4xMjQtMTMuOTk1LjQyMi01LjQzNSAxLjM3Ny00LjYzMSAxLjQzOC05LjQ5bC43NjctMi4zYy44ODQtNy4zNjcuMTQtOS43NDMgNS4yMjUtOC42MzhsMS4yMzUuMTA4YzMuNzQyLjE3IDguNjM5LS42MDIgMTEuNTE0LTEuOTM4IDYuMTktMi44NzEgOS44NjEtNy42NjcgMy43NTgtNi40MDh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTc1Ljk1NyAxMjIuMzA3Yy04LjIzMiAwLTEwLjg0LTYuNTE5LTExLjkwNy05LjE4NS0xLjU2Mi0zLjkwNy0xLjg5OS0xOS4wNjktMS41NTEtMzEuNTAzYTEuNTkgMS41OSAwIDAxMS42NC0xLjU1IDEuNTk0IDEuNTk0IDAgMDExLjU1IDEuNjM5Yy0uNDAxIDE0LjM0MS4xNjggMjcuMzM3IDEuMzI0IDMwLjIyOSAxLjgwNCA0LjUwOSA0LjU0IDguNDUzIDEyLjI3NSA2Ljc5NiA3LjM0My0xLjU3NSAxMC4wOTMtNC4zNTkgMTEuMzE4LTExLjQ2Ljk0LTUuNDQ5IDIuNzk5LTIwLjk1MSAzLjAyOC0yNC4wMWExLjU5MyAxLjU5MyAwIDAxMS43MS0xLjQ3MiAxLjU5NyAxLjU5NyAwIDAxMS40NzIgMS43MWMtLjIzOSAzLjE4NS0yLjA4OSAxOC42NTctMy4wNjUgMjQuMzE1LTEuNDQ2IDguMzg3LTUuMTg1IDEyLjE5MS0xMy43OTQgMTQuMDM3LTEuNDYzLjMxMy0yLjc5Mi40NTMtNCAuNDU0ek0zMS4zMjEgOTAuNDY2YTYuNzEgNi43MSAwIDAxLTIuMTE2LS4zNWMtNS4zNDctMS43ODQtMTAuNDQtMTAuNDkyLTE1LjEzOC0yNS44ODUtMy41NzYtMTEuNzE3LTUuODQyLTIzLjk0Ny02LjA0MS0yNy45MjItLjU4OS0xMS43ODQgMi40NDUtMjAuMTIxIDkuMDItMjQuNzc4IDEzLjAwNy05LjIxNiAzNC44ODgtLjQ0IDM1LjgxMy0uMDYyYTEuNTk2IDEuNTk2IDAgMDEtMS4yMDcgMi45NTVjLS4yMTEtLjA4Ni0yMS4xOTMtOC40OTItMzIuNzY4LS4yODUtNS42MjIgMy45ODYtOC4yMDMgMTEuMzkyLTcuNjcyIDIyLjAxMS4xNjcgMy4zNDkgMi4yODQgMTUuMjg1IDUuOTA2IDI3LjE0OSA0LjE5NCAxMy43NDIgOC45NjcgMjIuNDEzIDEzLjA5NiAyMy43OS42NDguMjE2IDIuNjIuODczIDUuNDM5LTIuNTE3QTI0NS4yNzIgMjQ1LjI3MiAwIDAxNDUuODggNzMuMDQ2YTEuNTk2IDEuNTk2IDAgMDEyLjMwNCAyLjIwOGMtLjA0OC4wNS00Ljg0NyA1LjA2Ny0xMC4wNzcgMTEuMzU5LTIuNDc3IDIuOTc5LTQuODUxIDMuODUzLTYuNzg2IDMuODUzem02OS40MjktMTMuNDQ1YTEuNTk2IDEuNTk2IDAgMDEtMS4zMjItMi40ODdjMTQuODYzLTIyLjA1NSAyMC4wOC00OC43MDQgMTUuNjEyLTU0LjQxNC01LjYyNC03LjE4Ni0xMy41NjUtMTAuOTM5LTIzLjYwNC0xMS4xNTYtNy40MzMtLjE2LTEzLjM0MSAxLjczOC0xNC4zMDcgMi4wNjlsLS4yNDMuMDk5Yy0uOTcxLjMwNS0xLjcxNi0uMjI3LTEuOTk3LS44NDlhMS42IDEuNiAwIDAxLjYzMS0yLjAyNWMuMDQ2LS4wMjcuMTkyLS4wODkuNDI5LS4xNzZsLS4wMjEuMDA2LjAyMS0uMDA3YzEuNjQxLS42MDEgNy42MzktMi40IDE1LjA2OC0yLjMxNSAxMS4xMDguMTE4IDIwLjI4NCA0LjQwMSAyNi41MzQgMTIuMzg4IDIuOTU3IDMuNzc5IDIuOTY0IDEyLjQ4NS4wMTkgMjMuODg3LTMuMDAyIDExLjYyNS04LjY1MSAyNC4xMTgtMTUuNDk3IDM0LjI3Ny0uMzA2LjQ1Ny0uODEuNzAzLTEuMzIzLjcwM3ptLjc2IDEwLjIxYy0yLjUzOCAwLTQuODEzLS4zNTgtNi4xNzUtMS4xNzQtMS40LS44MzktMS42NjctMS45NzktMS43MDItMi41ODQtLjM4Mi02LjcxIDMuMzItNy44NzggNS4yMDgtOC40MTEtLjI2My0uMzk4LS42MzctLjg2Ni0xLjAyNC0xLjM0OS0xLjEwMS0xLjM3Ni0yLjYwOS0zLjI2LTMuNzcxLTYuMDc4LS4xODItLjQ0LS43NTItMS40NjMtMS40MTItMi42NDgtMy41NzktNi40MTgtMTEuMDI2LTE5Ljc3My02LjI0Mi0yNi42MTIgMi4yMTQtMy4xNjUgNi42MjMtNC40MTEgMTMuMTE5LTMuNzE2Qzk3LjYgMjguODM3IDg4LjUgMTAuNjI1IDY2LjkwNyAxMC4yNzFjLTYuNDk0LS4xMDgtMTEuODIgMS44ODktMTUuODIyIDUuOTMtOC45NiA5LjA0OS04LjYzNiAyNS40MjItOC42MzEgMjUuNTg2YTEuNTk1IDEuNTk1IDAgMTEtMy4xOS4wODRjLS4wMi0uNzI3LS4zNTQtMTcuOTA5IDkuNTU0LTI3LjkxNkM1My40NTUgOS4yNzIgNTkuNTU5IDYuOTYgNjYuOTYgNy4wODFjMTMuODE0LjIyNyAyMi43MDYgNy4yNSAyNy43MzIgMTMuMTAxIDUuNDc5IDYuMzc3IDguMTY1IDEzLjQxMSA4LjM4NiAxNS43NTkuMTY1IDEuNzQ2LTEuMDg4IDIuMDk1LTEuMzQxIDIuMTQ3bC0uNTc2LjAxM2MtNi4zNzUtMS4wMjEtMTAuNDY1LS4zMTItMTIuMTU2IDIuMTA0LTMuNjM5IDUuMjAxIDMuNDA2IDE3LjgzNCA2LjQxNCAyMy4yMjkuNzY4IDEuMzc2IDEuMzIyIDIuMzcxIDEuNTc2IDIuOTg1Ljk4OCAyLjM5NiAyLjI3NyA0LjAwNiAzLjMxMiA1LjMuOTExIDEuMTM4IDEuNyAyLjEyNSAxLjk4MiAzLjI4My4xMzEuMjMgMS45OSAyLjk4IDEzLjAyMS43MDMgMi43NjUtLjU3IDQuNDIzLS4wODMgNC45MyAxLjQ1Ljk5NyAzLjAxNS00LjU5NyA2LjUzMi03LjY5NCA3Ljk3LTIuNzc1IDEuMjktNy4yMDQgMi4xMDYtMTEuMDM2IDIuMTA2em0tNC42OTYtNC4wMjFjLjM1LjM1MyAyLjEwMS45NjIgNS43MjcuODA2IDMuMjI0LS4xMzggNi42MjQtLjgzOSA4LjY2NC0xLjc4NiAyLjYwOS0xLjIxMiA0LjM1MS0yLjU2NyA1LjI1My0zLjQ5MmwtLjUuMDkyYy03LjA1MyAxLjQ1Ni0xMi4wNDIgMS4yNjItMTQuODI4LS41NzdhNi4xNjIgNi4xNjIgMCAwMS0uNTQtLjQwMWMtLjMwMi4xMTktLjU4MS4xOTctLjc4LjI1My0xLjU4LjQ0My0zLjIxNC45MDItMi45OTYgNS4xMDV6bS00NS41NjIgOC45MTVjLTEuNzUyIDAtMy41OTYtLjIzOS01LjQ3OS0uNzEtMS45NTEtLjQ4OC01LjI0LTEuOTU3LTUuMTktNC4zNy4wNTctMi43MDcgMy45OTQtMy41MTkgNS40NzYtMy44MjQgNS4zNTQtMS4xMDMgNS43MDMtMS41NDUgNy4zNzYtMy42Ny40ODgtLjYxOSAxLjA5NS0xLjM5IDEuOTIzLTIuMzE0IDEuMjI5LTEuMzc2IDIuNTcyLTIuMDczIDMuOTkyLTIuMDczLjk4OSAwIDEuOC4zMzUgMi4zMzYuNTU4IDEuNzA4LjcwOCAzLjEzMyAyLjQyIDMuNzE5IDQuNDY3LjUyOSAxLjg0Ny4yNzYgMy42MjUtLjcxIDUuMDA2LTMuMjM3IDQuNTMzLTcuODg2IDYuOTMtMTMuNDQzIDYuOTN6bS03LjIyMi00Ljk0M2MuNDgxLjM3MiAxLjQ0NS44NjkgMi41MTggMS4xMzcgMS42MzEuNDA4IDMuMjEzLjYxNSA0LjcwNS42MTUgNC41NDYgMCA4LjE5Ni0xLjg4MiAxMC44NDctNS41OTQuNTUzLS43NzQuMzg3LTEuNzU3LjIzOS0yLjI3NC0uMzEtMS4wODMtMS4wOC0yLjA2OC0xLjg3My0yLjM5Ny0uNDMtLjE3OC0uNzg3LS4zMTQtMS4xMTUtLjMxNC0uMTc2IDAtLjcxMiAwLTEuNjE0IDEuMDA5YTQxLjE0NiA0MS4xNDYgMCAwMC0xLjc5NCAyLjE2MmMtMi4wODQgMi42NDYtMy4wMzkgMy41NDQtOS4yMzkgNC44MjEtMS41MTMuMzEtMi4yODkuNjI2LTIuNjc0LjgzNXptMTIuMjY5LTcuMzZhMS41OTYgMS41OTYgMCAwMS0xLjU3NS0xLjM1NCA4LjIxOCA4LjIxOCAwIDAxLS4wOC0uNzk5Yy00LjA2NC0uMDc2LTcuOTg1LTEuODItMTAuOTYyLTQuOTI2LTMuNzY0LTMuOTI3LTUuNDc3LTkuMzY4LTQuNjk5LTE0LjkyNy44NDUtNi4wMzcuNTI5LTExLjM2Ni4zNTktMTQuMjI5LS4wNDctLjc5Ni0uMDgxLTEuMzcxLS4wNzktMS43NjkuMDAzLS41MDUuMDEzLTEuODQ0IDQuNDg5LTQuMTEzIDEuNTkyLS44MDcgNC43ODQtMi4yMTUgOC4yNzEtMi41NzYgNS43NzctLjU5NyA5LjU4NSAxLjk3NiAxMC43MjUgNy4yNDYgMy4wNzcgMTQuMjI4LjI0NCAyMC41MjEtMS44MjUgMjUuMTE3LS4zODUuODU2LS43NDkgMS42NjQtMS4wNCAyLjQ0N2wtLjI1Ny42OWMtMS4wOTMgMi45MzEtMi4wMzggNS40NjMtMS43NDggNy4zNTRhMS41OTUgMS41OTUgMCAwMS0xLjMzNSAxLjgxOWwtLjI0NC4wMnpNNDIuNDY0IDQyLjI2bC4wNjIgMS4xMzljLjE3NiAyLjk3NC41MDQgOC41MDgtLjM4NCAxNC44Ni0uNjQxIDQuNTg1Ljc1OSA5LjA2IDMuODQzIDEyLjI3NiAyLjQzNyAyLjU0MiA1LjY0NCAzLjk0NSA4Ljk0IDMuOTQ1aC4wNjhjLjM2OS0xLjU1NS45ODItMy4xOTcgMS42NDItNC45NjZsLjI1NS0uNjg2Yy4zMjktLjg4NC43MTQtMS43NCAxLjEyMi0yLjY0NiAxLjk5MS00LjQyNCA0LjQ3LTkuOTMxIDEuNjE1LTIzLjEzMi0uNTY1LTIuNjE1LTEuOTM2LTQuMTI4LTQuMTg5LTQuNjI3LTQuNjI4LTEuMDIyLTExLjUyNSAyLjQ1OS0xMi45NzQgMy44Mzd6bTkuNjMtLjY3N2MtLjA4LjU2NCAxLjAzMyAyLjA3IDIuNDg1IDIuMjcxIDEuNDQ5LjIwMyAyLjY4OS0uOTc1IDIuNzY4LTEuNTM5LjA3OS0uNTY0LTEuMDMzLTEuMTg2LTIuNDg1LTEuMzg4LTEuNDUxLS4yMDItMi42OTEuMDkyLTIuNzY4LjY1NnptMi44MTggMi44MjZsLS40MDctLjAyOGMtLjktLjEyNS0xLjgxLS42OTItMi40MzMtMS41MTgtLjIxOS0uMjktLjU3Ni0uODUyLS41MDUtMS4zNTQuMTAxLS43MzYuOTk5LTEuMTc3IDIuNC0xLjE3Ny4zMTMgMCAuNjM5LjAyMy45NjcuMDY5Ljc2Ni4xMDYgMS40NzcuMzI3IDIuMDAyLjYyLjkxLjUwOC45NzcgMS4wNzUuOTM2IDEuMzY4LS4xMTIuODEzLTEuNDA1IDIuMDItMi45NiAyLjAyem0tMi4yODktMi43MzJjLjA0NS4zNDguOTA3IDEuNDk2IDIuMDI5IDEuNjUxbC4yNjEuMDE4YzEuMDM2IDAgMS44MS0uODE1IDEuOTAxLTEuMDgyLS4wOTYtLjE4Mi0uNzYyLS42MzQtMi4wMjUtLjgxYTUuODIzIDUuODIzIDAgMDAtLjgyMS0uMDU5Yy0uODEyIDAtMS4yNDMuMTgzLTEuMzQ1LjI4MnptNDMuNjA1LTEuMjQ1Yy4wNzkuNTY0LTEuMDMzIDIuMDctMi40ODQgMi4yNzItMS40NS4yMDItMi42OTEtLjk3NS0yLjc3MS0xLjUzOS0uMDc2LS41NjQgMS4wMzYtMS4xODcgMi40ODYtMS4zODggMS40NS0uMjAzIDIuNjg5LjA5MiAyLjc2OS42NTV6bS0yLjgxOSAyLjU2Yy0xLjM5NiAwLTIuNjAxLTEuMDg2LTIuNy0xLjc5MS0uMTE1LS44NDYgMS4yNzgtMS40ODkgMi43MTItMS42ODguMzE2LS4wNDQuNjI5LS4wNjYuOTMtLjA2NiAxLjIzOCAwIDIuMDU4LjM2MyAyLjE0Ljk0OS4wNTMuMzc5LS4yMzguOTY0LS43MzkgMS40OTItLjMzMS4zNDctMS4wMjYuOTQ4LTEuOTczIDEuMDc5bC0uMzcuMDI1em0uOTQzLTMuMDEzYy0uMjc2IDAtLjU2NC4wMjEtLjg1Ni4wNjEtMS40NDEuMjAxLTIuMzAxLjc3OS0yLjI1OSAxLjA4OS4wNDguMzQxLjk2OCAxLjMzMiAyLjE3MyAxLjMzMmwuMjk3LS4wMjFjLjc4Ny0uMTA5IDEuMzc4LS42MjMgMS42Ni0uOTE5LjQ0My0uNDY1LjYxOS0uOTAzLjU5OC0xLjA1Mi0uMDI4LS4xOTgtLjU2LS40OS0xLjYxMy0uNDl6bTMuOTY1IDMyLjg0M2ExLjU5NCAxLjU5NCAwIDAxLTEuMzI0LTIuNDgzYzMuMzk4LTUuMDc1IDIuNzc2LTEwLjI1IDIuMTc1LTE1LjI1NS0uMjU3LTIuMTMyLS41MjEtNC4zMzctLjQ1My02LjQ1My4wNy0yLjE3Ny4zNDctMy45NzMuNjE0LTUuNzEuMzE3LTIuMDU4LjYxNy00LjAwMi40OTMtNi4zMWExLjU5NSAxLjU5NSAwIDExMy4xODYtLjE3MmMuMTQyIDIuNjM4LS4xOTcgNC44MzgtLjUyNSA2Ljk2Ny0uMjUzIDEuNjQzLS41MTUgMy4zNDItLjU3OCA1LjMyNy0uMDYxIDEuODc0LjE3OCAzLjg2NC40MzEgNS45Ny42NCA1LjMyMiAxLjM2NSAxMS4zNTQtMi42OTEgMTcuNDExYTEuNTk2IDEuNTk2IDAgMDEtMS4zMjguNzA4eiIvPjwvc3ZnPg==", "data:image/svg+xml;base64,PHN2ZyAgIHZpZXdCb3g9IjAgMCAxMjggMTI4IiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gIDxwYXRoICAgICBkPSJNIDYzLjk5MjU3OSw3Mi41MjEzMjUgNDEuNTUzNzMyLDYwLjY2MDMyMSAyLjYwMzQyMTEsNDAuMDc0MDU4IGMgLTAuMDM1NTU3LC0wLjAzNTU1IC0wLjEwNjY2MzcsLTAuMDM1NTUgLTAuMTQyMjE3NCwtMC4wMzU1NSAtMS40MjIxOTEzLC0wLjY3NTUyOCAtMi44Nzk5MzkyNywwLjc0NjY0MSAtMi4zNDY2MTUyLDIuMTY4ODYzIGwgMTkuODQ2Njk2NSw1MC42MTkzODMgMC4wMDM1LDAuMDEwOSBjIDAuMDIxMzQsMC4wNDk5NCAwLjAzOTEyLDAuMDk5NDQgMC4wNjA0NiwwLjE0OTMzNCAwLjgxNDE4OSwxLjg4Nzk1NiAyLjU5MTkzOCwzLjA1NCA0LjUyNjE0MywzLjUxMjY1NyAwLjE2MzUzOCwwLjAzNTg3IDAuMjgwNTI3LDAuMDY3ODIgMC40NzY5MTcsMC4xMDcwNzMgMC4xOTU0NTEsMC4wNDM1MSAwLjQ2ODgxLDAuMTAyODIgMC43MDM0NzEsMC4xMjA3NDUgMC4wMzkxMiwwLjAwMzMgMC4wNzQ2NywwLjAwMzMgMC4xMTM3ODksMC4wMDY1IGggMC4wMjg0NiBjIDAuMDI4NDEsMC4wMDQ0IDAuMDU2ODcsMC4wMDQ0IDAuMDg1MzMsMC4wMDc2IGggMC4wMzkwOCBjIDAuMDI0OTEsMC4wMDMzIDAuMDUzMzMsMC4wMDMzIDAuMDc4MjQsMC4wMDMzIGggMC4wNDYyMSBjIDAuMDI4NDYsMC4wMDQ0IDAuMDU2ODcsMC4wMDQ0IDAuMDg1MzMsMC4wMDQ0IHYgMCBjIDI1LjEzNTIzMiwyLjc0MDQxNSA1MC40OTM1NjIsMi43NDA0MTUgNzUuNjI4NzU1LDAgdiAwIGMgMC4zMDIwNywwIDAuNTk3MzIsLTAuMDE0NSAwLjg4MTQ3LC0wLjA0MjYzIDAuMDkyNiwtMC4wMTA5IDAuMTgxMzMsLTAuMDIxMzcgMC4yNzA1MSwtMC4wMzE5NSAwLjAxMDcsLTAuMDA0NCAwLjAyNDcsLTAuMDA0NCAwLjAzNTQsLTAuMDA3NiAwLjA2MDYsLTAuMDA3NiAwLjEyMDc0LC0wLjAxNzg4IDAuMTgxMzMsLTAuMDI4NTcgMC4wODg3LC0wLjAxMDkgMC4xNzc5MSwtMC4wMjgxMyAwLjI2NjY2LC0wLjA0NjEyIDAuMTc3OTEsLTAuMDM5MjUgMC4yNTg1NSwtMC4wNjczOCAwLjUwMDA0LC0wLjE1MDYgMC4yNDEwNiwtMC4wODI3NiAwLjY0MTY5LC0wLjIyNzg0IDAuODkyMTQsLTAuMzQ4NTg1IDAuMjUwODcsLTAuMTIwNzQ2IDAuNDI0NTIsLTAuMjM2NzkyIDAuNjM0NDQsLTAuMzY4MjAxIDAuMjU5NCwtMC4xNjM4MzcgMC41MDY0NCwtMC4zMzEwODYgMC43NTY4OSwtMC41MTg4MTIgMC4xMDc5NCwtMC4wODI3NiAwLjE4MTc1LC0wLjEzNTY4MyAwLjI1OTgzLC0wLjIxMDM1MSBsIC0wLjA0MjcsLTAuMDI0NzUgeiIgICAgIGZpbGw9IiNmZjRiNGIiICAgICBpZD0icGF0aDE0IiAgICAgc3R5bGU9InN0cm9rZS13aWR0aDowLjQyNjY1NyIgLz4gIDxwYXRoICAgICBkPSJtIDEyNS40NDYwNiw0MC4wNzQ1NyBoIC0wLjAzNTQgTCA4Ni40NDU3ODUsNjAuNjYwODM0IDEwOC4xMDU4Niw5Mi45MTk3NzYgMTI3LjkwMjcyLDQyLjIwNzg1NSB2IC0wLjA3MTA5IGMgMC40OTc5MSwtMS40OTMzNDYgLTEuMDMwOCwtMi44NDQzOTEgLTIuNDU2NjgsLTIuMDYyMjA1IiAgICAgZmlsbD0iIzdkMzUzYiIgICAgIGlkPSJwYXRoMTYiICAgICBzdHlsZT0ic3Ryb2tlLXdpZHRoOjAuNDI2NjU3IiAvPiAgPHBhdGggICAgIGQ9Im0gNjYuMDY5MTE3LDMwLjI4NjA1MyBjIC0wLjk5NTgxNiwtMS40NTQxOTEgLTMuMTY0NTEyLC0xLjQ1NDE5MSAtNC4xMjQ0ODgsMCBMIDQxLjU1MzgxNyw2MC42NjA1NzIgNjMuOTkyNTc5LDcyLjUyMTc2MSAxMDYuNTE2MTYsOTQuOTk1NDU4IGMgMC4yNjcwOSwtMC4yNjE1MzIgMC40ODEyNywtMC41MTYyNDkgMC43MDc0LC0wLjc4NTQ2OCAwLjMxOTk5LC0wLjM5NDY2NCAwLjYxODY1LC0wLjgxNzQ4MSAwLjg4MTksLTEuMjkwNjM5IEwgODYuNDQ1Mzc5LDYwLjY2MDU3MiBaIiAgICAgZmlsbD0iI2JkNDA0MyIgICAgIGlkPSJwYXRoMTgiICAgICBzdHlsZT0ic3Ryb2tlLXdpZHRoOjAuNDI2NjU3IiAvPjwvc3ZnPg=="],
          title: "PostgreSQL + Streamlit",
          desc: "Relational storage and interactive analytics UI"
        }
      ]
    },
    runtime: "Docker Compose",
    stack: "Python, Kafka, Airflow, PostgreSQL, Streamlit"
  },
  aws: {
    filename: "pipeline-aws-localstack.py",
    runtimeIcon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTI0IDVMNDEgMTQuNXYxOUwyNCA0MyA3IDMzLjV2LTE5TDI0IDV6IiBmaWxsPSIjMTBCOTgxIiBmaWxsLW9wYWNpdHk9IjAuMiIgc3Ryb2tlPSIjMTBCOTgxIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMjQgNXYxOW0wIDBsMTctOS41TTI0IDI0TDcgMTQuNU0yNCAyNHYxOSIgc3Ryb2tlPSIjMjJEM0VFIiBzdHJva2Utd2lkdGg9IjIuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+",
    baseRate: 860,
    unit: "rec/s",
    latency: "19ms",
    steps: {
      pt: [
        {
          step: "01 • EXTRAÇÃO & ETL",
          idleStatus: "● DF CLEAN",
          activeStatus: "⚡ LIMPANDO COM PANDAS",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48bGluZWFyR3JhZGllbnQgaWQ9InB5dGhvbi1vcmlnaW5hbC1hIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjcwLjI1MiIgeTE9IjEyMzcuNDc2IiB4Mj0iMTcwLjY1OSIgeTI9IjExNTEuMDg5IiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KC41NjMgMCAwIC0uNTY4IC0yOS4yMTUgNzA3LjgxNykiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzVBOUZENCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzMwNjk5OCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIyMDkuNDc0IiB5MT0iMTA5OC44MTEiIHgyPSIxNzMuNjIiIHkyPSIxMTQ5LjUzNyIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguNTYzIDAgMCAtLjU2OCAtMjkuMjE1IDcwNy44MTcpIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkQ0M0IiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGRkU4NzMiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGZpbGw9InVybCgjcHl0aG9uLW9yaWdpbmFsLWEpIiBkPSJNNjMuMzkxIDEuOTg4Yy00LjIyMi4wMi04LjI1Mi4zNzktMTEuOCAxLjAwNy0xMC40NSAxLjg0Ni0xMi4zNDYgNS43MS0xMi4zNDYgMTIuODM3djkuNDExaDI0LjY5M3YzLjEzN0gyOS45NzdjLTcuMTc2IDAtMTMuNDYgNC4zMTMtMTUuNDI2IDEyLjUyMS0yLjI2OCA5LjQwNS0yLjM2OCAxNS4yNzUgMCAyNS4wOTYgMS43NTUgNy4zMTEgNS45NDcgMTIuNTE5IDEzLjEyNCAxMi41MTloOC40OTFWNjcuMjM0YzAtOC4xNTEgNy4wNTEtMTUuMzQgMTUuNDI2LTE1LjM0aDI0LjY2NWM2Ljg2NiAwIDEyLjM0Ni01LjY1NCAxMi4zNDYtMTIuNTQ4VjE1LjgzM2MwLTYuNjkzLTUuNjQ2LTExLjcyLTEyLjM0Ni0xMi44MzctNC4yNDQtLjcwNi04LjY0NS0xLjAyNy0xMi44NjYtMS4wMDh6TTUwLjAzNyA5LjU1N2MyLjU1IDAgNC42MzQgMi4xMTcgNC42MzQgNC43MjEgMCAyLjU5My0yLjA4MyA0LjY5LTQuNjM0IDQuNjktMi41NiAwLTQuNjMzLTIuMDk3LTQuNjMzLTQuNjktLjAwMS0yLjYwNCAyLjA3My00LjcyMSA0LjYzMy00LjcyMXoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHBhdGggZmlsbD0idXJsKCNweXRob24tb3JpZ2luYWwtYikiIGQ9Ik05MS42ODIgMjguMzh2MTAuOTY2YzAgOC41LTcuMjA4IDE1LjY1NS0xNS40MjYgMTUuNjU1SDUxLjU5MWMtNi43NTYgMC0xMi4zNDYgNS43ODMtMTIuMzQ2IDEyLjU0OXYyMy41MTVjMCA2LjY5MSA1LjgxOCAxMC42MjggMTIuMzQ2IDEyLjU0NyA3LjgxNiAyLjI5NyAxNS4zMTIgMi43MTMgMjQuNjY1IDAgNi4yMTYtMS44MDEgMTIuMzQ2LTUuNDIzIDEyLjM0Ni0xMi41NDd2LTkuNDEySDYzLjkzOHYtMy4xMzhoMzcuMDEyYzcuMTc2IDAgOS44NTItNS4wMDUgMTIuMzQ4LTEyLjUxOSAyLjU3OC03LjczNSAyLjQ2Ny0xNS4xNzQgMC0yNS4wOTYtMS43NzQtNy4xNDUtNS4xNjEtMTIuNTIxLTEyLjM0OC0xMi41MjFoLTkuMjY4ek03Ny44MDkgODcuOTI3YzIuNTYxIDAgNC42MzQgMi4wOTcgNC42MzQgNC42OTIgMCAyLjYwMi0yLjA3NCA0LjcxOS00LjYzNCA0LjcxOS0yLjU1IDAtNC42MzMtMi4xMTctNC42MzMtNC43MTkgMC0yLjU5NSAyLjA4My00LjY5MiA0LjYzMy00LjY5MnoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHJhZGlhbEdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYyIgY3g9IjE4MjUuNjc4IiBjeT0iNDQ0LjQ1IiByPSIyNi43NDMiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMCAtLjI0IC0xLjA1NSAwIDUzMi45NzkgNTU3LjU3NikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNCOEI4QjgiIHN0b3Atb3BhY2l0eT0iLjQ5OCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdGN0Y3RiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD48cGF0aCBvcGFjaXR5PSIuNDQ0IiBmaWxsPSJ1cmwoI3B5dGhvbi1vcmlnaW5hbC1jKSIgZD0iTTk3LjMwOSAxMTkuNTk3YzAgMy41NDMtMTQuODE2IDYuNDE2LTMzLjA5MSA2LjQxNi0xOC4yNzYgMC0zMy4wOTItMi44NzMtMzMuMDkyLTYuNDE2IDAtMy41NDQgMTQuODE1LTYuNDE3IDMzLjA5Mi02LjQxNyAxOC4yNzUgMCAzMy4wOTEgMi44NzIgMzMuMDkxIDYuNDE3eiIvPjwvc3ZnPg0K", "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjODE4Q0Y4IiBkPSJNNDYuMjM2IDcuNTY3aDEzLjk5djI5LjA0N2gtMTMuOTlabTAgNTkuNjY4aDEzLjk5Vjk2LjI4aC0xMy45OVoiLz48cGF0aCBmaWxsPSIjZmZjYTAwIiBkPSJNNDYuMjM2IDQ1LjA5MmgxMy45OXYxMy43MDVoLTEzLjk5WiIvPjxwYXRoIGZpbGw9IiM4MThDRjgiIGQ9Ik0yMy43NjMgMzEuNDQ2aDEzLjk4OVYxMjhoLTEzLjk5Wk02OC4yNDUgOTEuMmgxMy45OXYyOS4wNDZoLTEzLjk5Wm0wLTU5LjcyaDEzLjk5djI5LjA0N2gtMTMuOTlaIi8+PHBhdGggZmlsbD0iI2U3MDQ4OCIgZD0iTTY4LjI0NSA2OS4wMTFoMTMuOTl2MTMuNzA1aC0xMy45OVoiLz48cGF0aCBmaWxsPSIjODE4Q0Y4IiBkPSJNOTAuMjQ4IDBoMTMuOTl2OTYuNTU0aC0xMy45OVoiLz48L3N2Zz4NCg=="],
          title: "Python + Pandas",
          desc: "Limpeza, tipagem e transformação de dados brutos"
        },
        {
          step: "02 • INTEGRAÇÃO CLOUD",
          idleStatus: "● SDK 200",
          activeStatus: "⚡ CHAMANDO API AWS",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHJlY3QgeD0iNiIgeT0iOCIgd2lkdGg9IjM2IiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iI0Y1OUUwQiIgZmlsbC1vcGFjaXR5PSIwLjIiIHN0cm9rZT0iI0ZCQkYyNCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTE2IDIwbDYgNC02IDRtMTAgMGg2IiBzdHJva2U9IiNGREU2OEEiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+", "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTI0IDVMNDEgMTQuNXYxOUwyNCA0MyA3IDMzLjV2LTE5TDI0IDV6IiBmaWxsPSIjMTBCOTgxIiBmaWxsLW9wYWNpdHk9IjAuMiIgc3Ryb2tlPSIjMTBCOTgxIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMjQgNXYxOW0wIDBsMTctOS41TTI0IDI0TDcgMTQuNU0yNCAyNHYxOSIgc3Ryb2tlPSIjMjJEM0VFIiBzdHJva2Utd2lkdGg9IjIuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+"],
          title: "SDK Boto3 + LocalStack",
          desc: "Automação local compatível com endpoints AWS"
        },
        {
          step: "03 • DATA LAKE & NOSQL",
          idleStatus: "● S3 + DDB",
          activeStatus: "⚡ GRAVANDO BUCKET/ITEM",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTExIDE0bDEzLTcgMTMgNy0zIDI0LTEwIDUtMTAtNS0zLTI0eiIgZmlsbD0iIzIyQzU1RSIgZmlsbC1vcGFjaXR5PSIwLjIyIiBzdHJva2U9IiMyMkM1NUUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxlbGxpcHNlIGN4PSIyNCIgY3k9IjE1IiByeD0iMTAiIHJ5PSIzLjUiIHN0cm9rZT0iIzg2RUZBQyIgc3Ryb2tlLXdpZHRoPSIyLjQiLz48L3N2Zz4=", "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InByZWZpeF9fYSIgeDE9Ii0xNS41MyIgeTE9IjkwLjUzIiB4Mj0iOTAuNTMiIHkyPSItMTUuNTMiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KDEuNzA2NjcgMCAwIDEuNzA2NjcgMCAwKSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmUyN2FkIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNTI3ZmZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZGF0YS1uYW1lPSJCbHVlIEdyYWRpZW50IiBjbGFzcz0icHJlZml4X19jbHMtMSIgZmlsbD0idXJsKCNwcmVmaXhfX2EpIiBkPSJNMCAwaDEyOHYxMjhIMHoiLz48cGF0aCBjbGFzcz0icHJlZml4X19jbHMtMiIgZD0iTTU2Ljc0NSAyMS4yNjZjLTE0LjA2MiAwLTI5LjAxMyA0LjE2NC0yOS4wMTMgMTEuOTQ3djEzLjczNmE2LjkzIDYuOTMgMCAwMDIuNTc3IDUuMDM3IDYuOTQ2IDYuOTQ2IDAgMDAtMi41NzcgNS4xMnYxMy42NTNhNi45MyA2LjkzIDAgMDAyLjU3NyA1LjEyQTYuOTQ2IDYuOTQ2IDAgMDAyNy43MzIgODF2MTMuNjU0YTIuMTMzIDIuMTMzIDAgMDAwIC4zNTZjLjQ2IDcuNDkzIDE1LjEzOCAxMS41MiAyOS4wMTMgMTEuNTIgMTMuODc2IDAgMjguNTUzLTQuMDI3IDI5LjAxNC0xMS41NTNhMS4yOCAxLjI4IDAgMDAwLS4zNlY4MC45NjNhNi44MjcgNi44MjcgMCAwMC0yLjU3Ny01LjEyIDYuOTMgNi45MyAwIDAwMi41NzctNS4xMnYtMS42MzdsLTExLjI4IDExLjI2M2EyNy43IDI3LjcgMCAwMDUuODM2LTIuMzczIDQuNDAzIDQuNDAzIDAgMDEyLjAzIDMuMDczYzAgMy4xMjQtNi42MiA2LjUyMS0xNi40NSA3LjkwNGE3Mi4wNzMgNzIuMDczIDAgMDEtOS4xNS42NDZINTUuMDRjLTEzLjc5LS4zMjQtMjMuODk0LTQuNjc2LTIzLjg5NC04LjUzM2E0LjQwMyA0LjQwMyAwIDAxMi4wMzQtMy4wN2M1LjM1OSAyLjk4NyAxNC4wNDMgNC43NiAyMy41NjYgNC43NmguMTlsLjk1NC0zLjQxM2gtMS4xNDRjLTkuMzg2IDAtMTguMDg4LTEuODYyLTIyLjcxMy00Ljc5Ny0xLjg0My0xLjIxMi0yLjg3LTIuNTIzLTIuODg3LTMuNjY3di03LjkwM2M1LjIyMyAzLjk5NCAxNS42MzQgNi4wNzcgMjUuNiA2LjA3NyAxLjM0OSAwIDIuNyAwIDQuMDE0LS4xMmwuOTctMy40MTRjLTEuNzA3LjEyLTMuMjk0LjE3LTQuOTg0LjE3LTE0LjY0MyAwLTI1LjYtNC40ODgtMjUuNi04LjUzM2E0LjQwMyA0LjQwMyAwIDAxMi4wMzQtMy4wNzNjNC43MSAyLjY0NSAxMS45NDQgNC4zIDIwLjE1MyA0LjY3NmwuMDg3LTMuNDEzYy04LjA3My0uMzkzLTE1LjM2LTIuMTMzLTE5LjM4Ny00LjcxLTEuODI2LTEuMTc4LTIuODUyLTIuNTEtMi44ODctMy42N3YtNy44ODNjNS4yMjMgMy45OTMgMTUuNjM0IDYuMDc2IDI1LjYgNi4wNzZoLjM3N2wxLjgxLTMuNDEzaC0yLjE4N2MtMTQuNjQzIDAtMjUuNi00LjQ4OS0yNS42LTguNTMzIDAtNC4wNDUgMTAuOTU3LTguNTM0IDI1LjYtOC41MzRhNjEuNDQgNjEuNDQgMCAwMTE0LjY0NCAxLjcwN2g5LjM3Yy01LjEyLTMuMTIzLTEzLjk2MS01LjEyLTI0LjAxNC01LjEyem0xMi44IDguNTE3YTEuNzA3IDEuNzA3IDAgMDAtMS41MTYuOTM2TDU3Ljc4OSA1MS4yYTEuNzA3IDEuNzA3IDAgMDAxLjUxNiAyLjUyN2g5LjY2bC05LjU5IDMxLjkzYTEuNzA3IDEuNzA3IDAgMDAuNzg0IDEuOTYzIDEuNzA3IDEuNzA3IDAgMDAuODUzLjI0IDEuNzA3IDEuNzA3IDAgMDAxLjMxNy0uNThsMzcuNTQ2LTM5LjI1M2ExLjcwNyAxLjcwNyAwIDAwLTEuMjMtMi44ODNoLTkuNTczbDQuMzY3LTEzLjEyN2ExLjcwNyAxLjcwNyAwIDAwLTEuNzA3LTIuMjMzem0uOTU3IDMuNDNoMTguNzczbC00LjM3IDEzLjEwNmExLjcwNyAxLjcwNyAwIDAwMS43MDcgMi4yNTRoNy45NTNsLTI5Ljg4MyAzMS4yMyA4LjIxLTI3LjMwN2ExLjcwNyAxLjcwNyAwIDAwLS4yNzMtMS41IDEuNzA3IDEuNzA3IDAgMDAtMS4zNjctLjY4M2gtOS4xOHptLTM0LjIzNyAxMS42MmEyLjEzMyAyLjEzMyAwIDAwLTIuMTMzIDIuMTMzIDIuMTMzIDIuMTMzIDAgMDAyLjEzMyAyLjEzMyAyLjEzMyAyLjEzMyAwIDAwMi4xMzQtMi4xMzMgMi4xMzMgMi4xMzMgMCAwMC0yLjEzNC0yLjEzM3ptMCAyMy44OTNhMi4xMzMgMi4xMzMgMCAwMC0yLjEzMyAyLjEzMyAyLjEzMyAyLjEzMyAwIDAwMi4xMzMgMi4xMzQgMi4xMzMgMi4xMzMgMCAwMDIuMTM0LTIuMTM0IDIuMTMzIDIuMTMzIDAgMDAtMi4xMzQtMi4xMzN6bS01LjEyIDE4LjExYzUuMjIzIDMuOTYgMTUuNjM0IDYuMDQgMjUuNiA2LjA0IDkuOTY3IDAgMjAuMzc4LTIuMDggMjUuNi02LjA0djcuODVjMCA0LjAyOC0xMC45NTYgOC41MzMtMjUuNiA4LjUzMy0xNC42NDMgMC0yNS42LTQuNDU0LTI1LjYtOC41MzN6bTUuMTIgNS43ODNhMi4xMzMgMi4xMzMgMCAwMC0yLjEzMyAyLjEzNCAyLjEzMyAyLjEzMyAwIDAwMi4xMzMgMi4xMzMgMi4xMzMgMi4xMzMgMCAwMDIuMTM0LTIuMTMzIDIuMTMzIDIuMTMzIDAgMDAtMi4xMzQtMi4xMzR6IiBmaWxsPSIjZmZmIi8+PC9zdmc+DQo="],
          title: "AWS S3 + DynamoDB",
          desc: "Object storage para arquivos e chave-valor NoSQL"
        }
      ],
      en: [
        {
          step: "01 • EXTRACT & ETL",
          idleStatus: "● DF CLEAN",
          activeStatus: "⚡ PANDAS TRANSFORM",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48bGluZWFyR3JhZGllbnQgaWQ9InB5dGhvbi1vcmlnaW5hbC1hIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjcwLjI1MiIgeTE9IjEyMzcuNDc2IiB4Mj0iMTcwLjY1OSIgeTI9IjExNTEuMDg5IiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KC41NjMgMCAwIC0uNTY4IC0yOS4yMTUgNzA3LjgxNykiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzVBOUZENCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzMwNjk5OCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIyMDkuNDc0IiB5MT0iMTA5OC44MTEiIHgyPSIxNzMuNjIiIHkyPSIxMTQ5LjUzNyIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguNTYzIDAgMCAtLjU2OCAtMjkuMjE1IDcwNy44MTcpIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkQ0M0IiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGRkU4NzMiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGZpbGw9InVybCgjcHl0aG9uLW9yaWdpbmFsLWEpIiBkPSJNNjMuMzkxIDEuOTg4Yy00LjIyMi4wMi04LjI1Mi4zNzktMTEuOCAxLjAwNy0xMC40NSAxLjg0Ni0xMi4zNDYgNS43MS0xMi4zNDYgMTIuODM3djkuNDExaDI0LjY5M3YzLjEzN0gyOS45NzdjLTcuMTc2IDAtMTMuNDYgNC4zMTMtMTUuNDI2IDEyLjUyMS0yLjI2OCA5LjQwNS0yLjM2OCAxNS4yNzUgMCAyNS4wOTYgMS43NTUgNy4zMTEgNS45NDcgMTIuNTE5IDEzLjEyNCAxMi41MTloOC40OTFWNjcuMjM0YzAtOC4xNTEgNy4wNTEtMTUuMzQgMTUuNDI2LTE1LjM0aDI0LjY2NWM2Ljg2NiAwIDEyLjM0Ni01LjY1NCAxMi4zNDYtMTIuNTQ4VjE1LjgzM2MwLTYuNjkzLTUuNjQ2LTExLjcyLTEyLjM0Ni0xMi44MzctNC4yNDQtLjcwNi04LjY0NS0xLjAyNy0xMi44NjYtMS4wMDh6TTUwLjAzNyA5LjU1N2MyLjU1IDAgNC42MzQgMi4xMTcgNC42MzQgNC43MjEgMCAyLjU5My0yLjA4MyA0LjY5LTQuNjM0IDQuNjktMi41NiAwLTQuNjMzLTIuMDk3LTQuNjMzLTQuNjktLjAwMS0yLjYwNCAyLjA3My00LjcyMSA0LjYzMy00LjcyMXoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHBhdGggZmlsbD0idXJsKCNweXRob24tb3JpZ2luYWwtYikiIGQ9Ik05MS42ODIgMjguMzh2MTAuOTY2YzAgOC41LTcuMjA4IDE1LjY1NS0xNS40MjYgMTUuNjU1SDUxLjU5MWMtNi43NTYgMC0xMi4zNDYgNS43ODMtMTIuMzQ2IDEyLjU0OXYyMy41MTVjMCA2LjY5MSA1LjgxOCAxMC42MjggMTIuMzQ2IDEyLjU0NyA3LjgxNiAyLjI5NyAxNS4zMTIgMi43MTMgMjQuNjY1IDAgNi4yMTYtMS44MDEgMTIuMzQ2LTUuNDIzIDEyLjM0Ni0xMi41NDd2LTkuNDEySDYzLjkzOHYtMy4xMzhoMzcuMDEyYzcuMTc2IDAgOS44NTItNS4wMDUgMTIuMzQ4LTEyLjUxOSAyLjU3OC03LjczNSAyLjQ2Ny0xNS4xNzQgMC0yNS4wOTYtMS43NzQtNy4xNDUtNS4xNjEtMTIuNTIxLTEyLjM0OC0xMi41MjFoLTkuMjY4ek03Ny44MDkgODcuOTI3YzIuNTYxIDAgNC42MzQgMi4wOTcgNC42MzQgNC42OTIgMCAyLjYwMi0yLjA3NCA0LjcxOS00LjYzNCA0LjcxOS0yLjU1IDAtNC42MzMtMi4xMTctNC42MzMtNC43MTkgMC0yLjU5NSAyLjA4My00LjY5MiA0LjYzMy00LjY5MnoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHJhZGlhbEdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYyIgY3g9IjE4MjUuNjc4IiBjeT0iNDQ0LjQ1IiByPSIyNi43NDMiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMCAtLjI0IC0xLjA1NSAwIDUzMi45NzkgNTU3LjU3NikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNCOEI4QjgiIHN0b3Atb3BhY2l0eT0iLjQ5OCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdGN0Y3RiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD48cGF0aCBvcGFjaXR5PSIuNDQ0IiBmaWxsPSJ1cmwoI3B5dGhvbi1vcmlnaW5hbC1jKSIgZD0iTTk3LjMwOSAxMTkuNTk3YzAgMy41NDMtMTQuODE2IDYuNDE2LTMzLjA5MSA2LjQxNi0xOC4yNzYgMC0zMy4wOTItMi44NzMtMzMuMDkyLTYuNDE2IDAtMy41NDQgMTQuODE1LTYuNDE3IDMzLjA5Mi02LjQxNyAxOC4yNzUgMCAzMy4wOTEgMi44NzIgMzMuMDkxIDYuNDE3eiIvPjwvc3ZnPg0K", "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjODE4Q0Y4IiBkPSJNNDYuMjM2IDcuNTY3aDEzLjk5djI5LjA0N2gtMTMuOTlabTAgNTkuNjY4aDEzLjk5Vjk2LjI4aC0xMy45OVoiLz48cGF0aCBmaWxsPSIjZmZjYTAwIiBkPSJNNDYuMjM2IDQ1LjA5MmgxMy45OXYxMy43MDVoLTEzLjk5WiIvPjxwYXRoIGZpbGw9IiM4MThDRjgiIGQ9Ik0yMy43NjMgMzEuNDQ2aDEzLjk4OVYxMjhoLTEzLjk5Wk02OC4yNDUgOTEuMmgxMy45OXYyOS4wNDZoLTEzLjk5Wm0wLTU5LjcyaDEzLjk5djI5LjA0N2gtMTMuOTlaIi8+PHBhdGggZmlsbD0iI2U3MDQ4OCIgZD0iTTY4LjI0NSA2OS4wMTFoMTMuOTl2MTMuNzA1aC0xMy45OVoiLz48cGF0aCBmaWxsPSIjODE4Q0Y4IiBkPSJNOTAuMjQ4IDBoMTMuOTl2OTYuNTU0aC0xMy45OVoiLz48L3N2Zz4NCg=="],
          title: "Python + Pandas",
          desc: "Data cleaning, typing, and structured transformation"
        },
        {
          step: "02 • CLOUD SDK",
          idleStatus: "● SDK 200",
          activeStatus: "⚡ CALLING AWS API",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHJlY3QgeD0iNiIgeT0iOCIgd2lkdGg9IjM2IiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iI0Y1OUUwQiIgZmlsbC1vcGFjaXR5PSIwLjIiIHN0cm9rZT0iI0ZCQkYyNCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTE2IDIwbDYgNC02IDRtMTAgMGg2IiBzdHJva2U9IiNGREU2OEEiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+", "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTI0IDVMNDEgMTQuNXYxOUwyNCA0MyA3IDMzLjV2LTE5TDI0IDV6IiBmaWxsPSIjMTBCOTgxIiBmaWxsLW9wYWNpdHk9IjAuMiIgc3Ryb2tlPSIjMTBCOTgxIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMjQgNXYxOW0wIDBsMTctOS41TTI0IDI0TDcgMTQuNU0yNCAyNHYxOSIgc3Ryb2tlPSIjMjJEM0VFIiBzdHJva2Utd2lkdGg9IjIuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+"],
          title: "Boto3 SDK + LocalStack",
          desc: "Local cloud automation compatible with AWS APIs"
        },
        {
          step: "03 • DATA LAKE & NOSQL",
          idleStatus: "● S3 + DDB",
          activeStatus: "⚡ WRITING BUCKET/ITEM",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTExIDE0bDEzLTcgMTMgNy0zIDI0LTEwIDUtMTAtNS0zLTI0eiIgZmlsbD0iIzIyQzU1RSIgZmlsbC1vcGFjaXR5PSIwLjIyIiBzdHJva2U9IiMyMkM1NUUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxlbGxpcHNlIGN4PSIyNCIgY3k9IjE1IiByeD0iMTAiIHJ5PSIzLjUiIHN0cm9rZT0iIzg2RUZBQyIgc3Ryb2tlLXdpZHRoPSIyLjQiLz48L3N2Zz4=", "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InByZWZpeF9fYSIgeDE9Ii0xNS41MyIgeTE9IjkwLjUzIiB4Mj0iOTAuNTMiIHkyPSItMTUuNTMiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KDEuNzA2NjcgMCAwIDEuNzA2NjcgMCAwKSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmUyN2FkIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNTI3ZmZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZGF0YS1uYW1lPSJCbHVlIEdyYWRpZW50IiBjbGFzcz0icHJlZml4X19jbHMtMSIgZmlsbD0idXJsKCNwcmVmaXhfX2EpIiBkPSJNMCAwaDEyOHYxMjhIMHoiLz48cGF0aCBjbGFzcz0icHJlZml4X19jbHMtMiIgZD0iTTU2Ljc0NSAyMS4yNjZjLTE0LjA2MiAwLTI5LjAxMyA0LjE2NC0yOS4wMTMgMTEuOTQ3djEzLjczNmE2LjkzIDYuOTMgMCAwMDIuNTc3IDUuMDM3IDYuOTQ2IDYuOTQ2IDAgMDAtMi41NzcgNS4xMnYxMy42NTNhNi45MyA2LjkzIDAgMDAyLjU3NyA1LjEyQTYuOTQ2IDYuOTQ2IDAgMDAyNy43MzIgODF2MTMuNjU0YTIuMTMzIDIuMTMzIDAgMDAwIC4zNTZjLjQ2IDcuNDkzIDE1LjEzOCAxMS41MiAyOS4wMTMgMTEuNTIgMTMuODc2IDAgMjguNTUzLTQuMDI3IDI5LjAxNC0xMS41NTNhMS4yOCAxLjI4IDAgMDAwLS4zNlY4MC45NjNhNi44MjcgNi44MjcgMCAwMC0yLjU3Ny01LjEyIDYuOTMgNi45MyAwIDAwMi41NzctNS4xMnYtMS42MzdsLTExLjI4IDExLjI2M2EyNy43IDI3LjcgMCAwMDUuODM2LTIuMzczIDQuNDAzIDQuNDAzIDAgMDEyLjAzIDMuMDczYzAgMy4xMjQtNi42MiA2LjUyMS0xNi40NSA3LjkwNGE3Mi4wNzMgNzIuMDczIDAgMDEtOS4xNS42NDZINTUuMDRjLTEzLjc5LS4zMjQtMjMuODk0LTQuNjc2LTIzLjg5NC04LjUzM2E0LjQwMyA0LjQwMyAwIDAxMi4wMzQtMy4wN2M1LjM1OSAyLjk4NyAxNC4wNDMgNC43NiAyMy41NjYgNC43NmguMTlsLjk1NC0zLjQxM2gtMS4xNDRjLTkuMzg2IDAtMTguMDg4LTEuODYyLTIyLjcxMy00Ljc5Ny0xLjg0My0xLjIxMi0yLjg3LTIuNTIzLTIuODg3LTMuNjY3di03LjkwM2M1LjIyMyAzLjk5NCAxNS42MzQgNi4wNzcgMjUuNiA2LjA3NyAxLjM0OSAwIDIuNyAwIDQuMDE0LS4xMmwuOTctMy40MTRjLTEuNzA3LjEyLTMuMjk0LjE3LTQuOTg0LjE3LTE0LjY0MyAwLTI1LjYtNC40ODgtMjUuNi04LjUzM2E0LjQwMyA0LjQwMyAwIDAxMi4wMzQtMy4wNzNjNC43MSAyLjY0NSAxMS45NDQgNC4zIDIwLjE1MyA0LjY3NmwuMDg3LTMuNDEzYy04LjA3My0uMzkzLTE1LjM2LTIuMTMzLTE5LjM4Ny00LjcxLTEuODI2LTEuMTc4LTIuODUyLTIuNTEtMi44ODctMy42N3YtNy44ODNjNS4yMjMgMy45OTMgMTUuNjM0IDYuMDc2IDI1LjYgNi4wNzZoLjM3N2wxLjgxLTMuNDEzaC0yLjE4N2MtMTQuNjQzIDAtMjUuNi00LjQ4OS0yNS42LTguNTMzIDAtNC4wNDUgMTAuOTU3LTguNTM0IDI1LjYtOC41MzRhNjEuNDQgNjEuNDQgMCAwMTE0LjY0NCAxLjcwN2g5LjM3Yy01LjEyLTMuMTIzLTEzLjk2MS01LjEyLTI0LjAxNC01LjEyem0xMi44IDguNTE3YTEuNzA3IDEuNzA3IDAgMDAtMS41MTYuOTM2TDU3Ljc4OSA1MS4yYTEuNzA3IDEuNzA3IDAgMDAxLjUxNiAyLjUyN2g5LjY2bC05LjU5IDMxLjkzYTEuNzA3IDEuNzA3IDAgMDAuNzg0IDEuOTYzIDEuNzA3IDEuNzA3IDAgMDAuODUzLjI0IDEuNzA3IDEuNzA3IDAgMDAxLjMxNy0uNThsMzcuNTQ2LTM5LjI1M2ExLjcwNyAxLjcwNyAwIDAwLTEuMjMtMi44ODNoLTkuNTczbDQuMzY3LTEzLjEyN2ExLjcwNyAxLjcwNyAwIDAwLTEuNzA3LTIuMjMzem0uOTU3IDMuNDNoMTguNzczbC00LjM3IDEzLjEwNmExLjcwNyAxLjcwNyAwIDAwMS43MDcgMi4yNTRoNy45NTNsLTI5Ljg4MyAzMS4yMyA4LjIxLTI3LjMwN2ExLjcwNyAxLjcwNyAwIDAwLS4yNzMtMS41IDEuNzA3IDEuNzA3IDAgMDAtMS4zNjctLjY4M2gtOS4xOHptLTM0LjIzNyAxMS42MmEyLjEzMyAyLjEzMyAwIDAwLTIuMTMzIDIuMTMzIDIuMTMzIDIuMTMzIDAgMDAyLjEzMyAyLjEzMyAyLjEzMyAyLjEzMyAwIDAwMi4xMzQtMi4xMzMgMi4xMzMgMi4xMzMgMCAwMC0yLjEzNC0yLjEzM3ptMCAyMy44OTNhMi4xMzMgMi4xMzMgMCAwMC0yLjEzMyAyLjEzMyAyLjEzMyAyLjEzMyAwIDAwMi4xMzMgMi4xMzQgMi4xMzMgMi4xMzMgMCAwMDIuMTM0LTIuMTM0IDIuMTMzIDIuMTMzIDAgMDAtMi4xMzQtMi4xMzN6bS01LjEyIDE4LjExYzUuMjIzIDMuOTYgMTUuNjM0IDYuMDQgMjUuNiA2LjA0IDkuOTY3IDAgMjAuMzc4LTIuMDggMjUuNi02LjA0djcuODVjMCA0LjAyOC0xMC45NTYgOC41MzMtMjUuNiA4LjUzMy0xNC42NDMgMC0yNS42LTQuNDU0LTI1LjYtOC41MzN6bTUuMTIgNS43ODNhMi4xMzMgMi4xMzMgMCAwMC0yLjEzMyAyLjEzNCAyLjEzMyAyLjEzMyAwIDAwMi4xMzMgMi4xMzMgMi4xMzMgMi4xMzMgMCAwMDIuMTM0LTIuMTMzIDIuMTMzIDIuMTMzIDAgMDAtMi4xMzQtMi4xMzR6IiBmaWxsPSIjZmZmIi8+PC9zdmc+DQo="],
          title: "AWS S3 + DynamoDB",
          desc: "Object storage buckets and serverless key-value NoSQL"
        }
      ]
    },
    runtime: "LocalStack Cloud",
    stack: "Python, Pandas, Boto3, AWS S3, DynamoDB"
  },
  polyglot: {
    filename: "onboarding-polyglot.py",
    runtimeIcon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48bGluZWFyR3JhZGllbnQgaWQ9InB5dGhvbi1vcmlnaW5hbC1hIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjcwLjI1MiIgeTE9IjEyMzcuNDc2IiB4Mj0iMTcwLjY1OSIgeTI9IjExNTEuMDg5IiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KC41NjMgMCAwIC0uNTY4IC0yOS4yMTUgNzA3LjgxNykiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzVBOUZENCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzMwNjk5OCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIyMDkuNDc0IiB5MT0iMTA5OC44MTEiIHgyPSIxNzMuNjIiIHkyPSIxMTQ5LjUzNyIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguNTYzIDAgMCAtLjU2OCAtMjkuMjE1IDcwNy44MTcpIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkQ0M0IiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGRkU4NzMiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGZpbGw9InVybCgjcHl0aG9uLW9yaWdpbmFsLWEpIiBkPSJNNjMuMzkxIDEuOTg4Yy00LjIyMi4wMi04LjI1Mi4zNzktMTEuOCAxLjAwNy0xMC40NSAxLjg0Ni0xMi4zNDYgNS43MS0xMi4zNDYgMTIuODM3djkuNDExaDI0LjY5M3YzLjEzN0gyOS45NzdjLTcuMTc2IDAtMTMuNDYgNC4zMTMtMTUuNDI2IDEyLjUyMS0yLjI2OCA5LjQwNS0yLjM2OCAxNS4yNzUgMCAyNS4wOTYgMS43NTUgNy4zMTEgNS45NDcgMTIuNTE5IDEzLjEyNCAxMi41MTloOC40OTFWNjcuMjM0YzAtOC4xNTEgNy4wNTEtMTUuMzQgMTUuNDI2LTE1LjM0aDI0LjY2NWM2Ljg2NiAwIDEyLjM0Ni01LjY1NCAxMi4zNDYtMTIuNTQ4VjE1LjgzM2MwLTYuNjkzLTUuNjQ2LTExLjcyLTEyLjM0Ni0xMi44MzctNC4yNDQtLjcwNi04LjY0NS0xLjAyNy0xMi44NjYtMS4wMDh6TTUwLjAzNyA5LjU1N2MyLjU1IDAgNC42MzQgMi4xMTcgNC42MzQgNC43MjEgMCAyLjU5My0yLjA4MyA0LjY5LTQuNjM0IDQuNjktMi41NiAwLTQuNjMzLTIuMDk3LTQuNjMzLTQuNjktLjAwMS0yLjYwNCAyLjA3My00LjcyMSA0LjYzMy00LjcyMXoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHBhdGggZmlsbD0idXJsKCNweXRob24tb3JpZ2luYWwtYikiIGQ9Ik05MS42ODIgMjguMzh2MTAuOTY2YzAgOC41LTcuMjA4IDE1LjY1NS0xNS40MjYgMTUuNjU1SDUxLjU5MWMtNi43NTYgMC0xMi4zNDYgNS43ODMtMTIuMzQ2IDEyLjU0OXYyMy41MTVjMCA2LjY5MSA1LjgxOCAxMC42MjggMTIuMzQ2IDEyLjU0NyA3LjgxNiAyLjI5NyAxNS4zMTIgMi43MTMgMjQuNjY1IDAgNi4yMTYtMS44MDEgMTIuMzQ2LTUuNDIzIDEyLjM0Ni0xMi41NDd2LTkuNDEySDYzLjkzOHYtMy4xMzhoMzcuMDEyYzcuMTc2IDAgOS44NTItNS4wMDUgMTIuMzQ4LTEyLjUxOSAyLjU3OC03LjczNSAyLjQ2Ny0xNS4xNzQgMC0yNS4wOTYtMS43NzQtNy4xNDUtNS4xNjEtMTIuNTIxLTEyLjM0OC0xMi41MjFoLTkuMjY4ek03Ny44MDkgODcuOTI3YzIuNTYxIDAgNC42MzQgMi4wOTcgNC42MzQgNC42OTIgMCAyLjYwMi0yLjA3NCA0LjcxOS00LjYzNCA0LjcxOS0yLjU1IDAtNC42MzMtMi4xMTctNC42MzMtNC43MTkgMC0yLjU5NSAyLjA4My00LjY5MiA0LjYzMy00LjY5MnoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHJhZGlhbEdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYyIgY3g9IjE4MjUuNjc4IiBjeT0iNDQ0LjQ1IiByPSIyNi43NDMiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMCAtLjI0IC0xLjA1NSAwIDUzMi45NzkgNTU3LjU3NikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNCOEI4QjgiIHN0b3Atb3BhY2l0eT0iLjQ5OCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdGN0Y3RiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD48cGF0aCBvcGFjaXR5PSIuNDQ0IiBmaWxsPSJ1cmwoI3B5dGhvbi1vcmlnaW5hbC1jKSIgZD0iTTk3LjMwOSAxMTkuNTk3YzAgMy41NDMtMTQuODE2IDYuNDE2LTMzLjA5MSA2LjQxNi0xOC4yNzYgMC0zMy4wOTItMi44NzMtMzMuMDkyLTYuNDE2IDAtMy41NDQgMTQuODE1LTYuNDE3IDMzLjA5Mi02LjQxNyAxOC4yNzUgMCAzMy4wOTEgMi44NzIgMzMuMDkxIDYuNDE3eiIvPjwvc3ZnPg0K",
    baseRate: 420,
    unit: "req/s",
    latency: "9ms",
    steps: {
      pt: [
        {
          step: "01 • APLICAÇÃO",
          idleStatus: "● ROUTER OK",
          activeStatus: "⚡ VALIDANDO CADASTRO",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48bGluZWFyR3JhZGllbnQgaWQ9InB5dGhvbi1vcmlnaW5hbC1hIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjcwLjI1MiIgeTE9IjEyMzcuNDc2IiB4Mj0iMTcwLjY1OSIgeTI9IjExNTEuMDg5IiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KC41NjMgMCAwIC0uNTY4IC0yOS4yMTUgNzA3LjgxNykiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzVBOUZENCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzMwNjk5OCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIyMDkuNDc0IiB5MT0iMTA5OC44MTEiIHgyPSIxNzMuNjIiIHkyPSIxMTQ5LjUzNyIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguNTYzIDAgMCAtLjU2OCAtMjkuMjE1IDcwNy44MTcpIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkQ0M0IiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGRkU4NzMiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGZpbGw9InVybCgjcHl0aG9uLW9yaWdpbmFsLWEpIiBkPSJNNjMuMzkxIDEuOTg4Yy00LjIyMi4wMi04LjI1Mi4zNzktMTEuOCAxLjAwNy0xMC40NSAxLjg0Ni0xMi4zNDYgNS43MS0xMi4zNDYgMTIuODM3djkuNDExaDI0LjY5M3YzLjEzN0gyOS45NzdjLTcuMTc2IDAtMTMuNDYgNC4zMTMtMTUuNDI2IDEyLjUyMS0yLjI2OCA5LjQwNS0yLjM2OCAxNS4yNzUgMCAyNS4wOTYgMS43NTUgNy4zMTEgNS45NDcgMTIuNTE5IDEzLjEyNCAxMi41MTloOC40OTFWNjcuMjM0YzAtOC4xNTEgNy4wNTEtMTUuMzQgMTUuNDI2LTE1LjM0aDI0LjY2NWM2Ljg2NiAwIDEyLjM0Ni01LjY1NCAxMi4zNDYtMTIuNTQ4VjE1LjgzM2MwLTYuNjkzLTUuNjQ2LTExLjcyLTEyLjM0Ni0xMi44MzctNC4yNDQtLjcwNi04LjY0NS0xLjAyNy0xMi44NjYtMS4wMDh6TTUwLjAzNyA5LjU1N2MyLjU1IDAgNC42MzQgMi4xMTcgNC42MzQgNC43MjEgMCAyLjU5My0yLjA4MyA0LjY5LTQuNjM0IDQuNjktMi41NiAwLTQuNjMzLTIuMDk3LTQuNjMzLTQuNjktLjAwMS0yLjYwNCAyLjA3My00LjcyMSA0LjYzMy00LjcyMXoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHBhdGggZmlsbD0idXJsKCNweXRob24tb3JpZ2luYWwtYikiIGQ9Ik05MS42ODIgMjguMzh2MTAuOTY2YzAgOC41LTcuMjA4IDE1LjY1NS0xNS40MjYgMTUuNjU1SDUxLjU5MWMtNi43NTYgMC0xMi4zNDYgNS43ODMtMTIuMzQ2IDEyLjU0OXYyMy41MTVjMCA2LjY5MSA1LjgxOCAxMC42MjggMTIuMzQ2IDEyLjU0NyA3LjgxNiAyLjI5NyAxNS4zMTIgMi43MTMgMjQuNjY1IDAgNi4yMTYtMS44MDEgMTIuMzQ2LTUuNDIzIDEyLjM0Ni0xMi41NDd2LTkuNDEySDYzLjkzOHYtMy4xMzhoMzcuMDEyYzcuMTc2IDAgOS44NTItNS4wMDUgMTIuMzQ4LTEyLjUxOSAyLjU3OC03LjczNSAyLjQ2Ny0xNS4xNzQgMC0yNS4wOTYtMS43NzQtNy4xNDUtNS4xNjEtMTIuNTIxLTEyLjM0OC0xMi41MjFoLTkuMjY4ek03Ny44MDkgODcuOTI3YzIuNTYxIDAgNC42MzQgMi4wOTcgNC42MzQgNC42OTIgMCAyLjYwMi0yLjA3NCA0LjcxOS00LjYzNCA0LjcxOS0yLjU1IDAtNC42MzMtMi4xMTctNC42MzMtNC43MTkgMC0yLjU5NSAyLjA4My00LjY5MiA0LjYzMy00LjY5MnoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHJhZGlhbEdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYyIgY3g9IjE4MjUuNjc4IiBjeT0iNDQ0LjQ1IiByPSIyNi43NDMiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMCAtLjI0IC0xLjA1NSAwIDUzMi45NzkgNTU3LjU3NikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNCOEI4QjgiIHN0b3Atb3BhY2l0eT0iLjQ5OCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdGN0Y3RiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD48cGF0aCBvcGFjaXR5PSIuNDQ0IiBmaWxsPSJ1cmwoI3B5dGhvbi1vcmlnaW5hbC1jKSIgZD0iTTk3LjMwOSAxMTkuNTk3YzAgMy41NDMtMTQuODE2IDYuNDE2LTMzLjA5MSA2LjQxNi0xOC4yNzYgMC0zMy4wOTItMi44NzMtMzMuMDkyLTYuNDE2IDAtMy41NDQgMTQuODE1LTYuNDE3IDMzLjA5Mi02LjQxNyAxOC4yNzUgMCAzMy4wOTEgMi44NzIgMzMuMDkxIDYuNDE3eiIvPjwvc3ZnPg0K"],
          title: "Back-end em Python",
          desc: "Regras de negócio e roteamento híbrido de dados"
        },
        {
          step: "02 • RELACIONAL (SQL)",
          idleStatus: "● ACID OK",
          activeStatus: "⚡ COMMIT POSTGRESQL",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNOTMuODA5IDkyLjExMmMuNzg1LTYuNTMzLjU1LTcuNDkyIDUuNDE2LTYuNDMzbDEuMjM1LjEwOGMzLjc0Mi4xNyA4LjYzNy0uNjAyIDExLjUxMy0xLjkzOCA2LjE5MS0yLjg3MyA5Ljg2MS03LjY2OCAzLjc1OC02LjQwOS0xMy45MjQgMi44NzMtMTQuODgxLTEuODQyLTE0Ljg4MS0xLjg0MiAxNC43MDMtMjEuODE1IDIwLjg0OS00OS41MDggMTUuNTQzLTU2LjI4Ny0xNC40Ny0xOC40ODktMzkuNTE3LTkuNzQ2LTM5LjkzNi05LjUybC0uMTM0LjAyNWMtMi43NTEtLjU3MS01LjgzLS45MTItOS4yODktLjk2OC02LjMwMS0uMTA0LTExLjA4MiAxLjY1Mi0xNC43MDkgNC40MDIgMCAwLTQ0LjY4My0xOC40MDktNDIuNjA0IDIzLjE1MS40NDIgOC44NDEgMTIuNjcyIDY2Ljg5OCAyNy4yNiA0OS4zNjIgNS4zMzItNi40MTIgMTAuNDg0LTExLjgzNCAxMC40ODQtMTEuODM0IDIuNTU4IDEuNjk5IDUuNjIyIDIuNTY3IDguODM0IDIuMjU1bC4yNDktLjIxMmMtLjA3OC43OTYtLjA0NCAxLjU3NS4wOTkgMi40OTctMy43NTcgNC4xOTktMi42NTMgNC45MzYtMTAuMTY2IDYuNDgyLTcuNjAyIDEuNTY2LTMuMTM2IDQuMzU1LS4yMjEgNS4wODQgMy41MzUuODg0IDExLjcxMiAyLjEzNiAxNy4yMzgtNS41OThsLS4yMi44ODJjMS40NzQgMS4xOCAxLjM3NSA4LjQ3NyAxLjU4MyAxMy42OS4yMDkgNS4yMTQuNTU4IDEwLjA3OSAxLjYyMSAxMi45NDggMS4wNjMgMi44NjggMi4zMTcgMTAuMjU2IDEyLjE5MSA4LjE0IDguMjUyLTEuNzY0IDE0LjU2MS00LjMwOSAxNS4xMzYtMjcuOTg1Ii8+PHBhdGggZD0iTTc1LjQ1OCAxMjUuMjU2Yy00LjM2NyAwLTcuMjExLTEuNjg5LTguOTM4LTMuMzItMi42MDctMi40Ni0zLjY0MS01LjYyOS00LjI1OS03LjUyMmwtLjI2Ny0uNzljLTEuMjQ0LTMuMzU4LTEuNjY2LTguMTkzLTEuOTE2LTE0LjQxOS0uMDM4LS45MzUtLjA2NC0xLjg5OC0uMDkzLTIuOTE5LS4wMjEtLjc0Ny0uMDQ3LTEuNjg0LS4wODUtMi42NjRhMTguOCAxOC44IDAgMDEtNC45NjIgMS41NjhjLTMuMDc5LjUyNi02LjM4OS4zNTYtOS44NC0uNTA3LTIuNDM1LS42MDktNC45NjUtMS44NzEtNi40MDctMy44Mi00LjIwMyAzLjY4MS04LjIxMiAzLjE4Mi0xMC4zOTYgMi40NTMtMy44NTMtMS4yODUtNy4zMDEtNC44OTYtMTAuNTQyLTExLjAzNy0yLjMwOS00LjM3NS00LjU0Mi0xMC4wNzUtNi42MzgtMTYuOTQzLTMuNjUtMTEuOTYtNS45NjktMjQuNTU3LTYuMTc1LTI4LjY5M0M0LjI5MiAyMy42OTggNy43NzcgMTQuNDQgMTUuMjk2IDkuMTI5IDI3LjE1Ny43NTEgNDUuMTI4IDUuNjc4IDUxLjY4IDcuOTE1YzQuNDAyLTIuNjUzIDkuNTgxLTMuOTQ0IDE1LjQzMy0zLjg1MSAzLjE0My4wNTEgNi4xMzYuMzI3IDguOTE2LjgyMyAyLjktLjkxMiA4LjYyOC0yLjIyMSAxNS4xODUtMi4xMzkgMTIuMDgxLjE0NCAyMi4wOTIgNC44NTIgMjguOTQ5IDEzLjYxNSA0Ljg5NCA2LjI1MiAyLjQ3NCAxOS4zODEuNTk3IDI2LjY1MS0yLjY0MiAxMC4yMjYtNy4yNzEgMjEuMTAyLTEyLjk1NyAzMC41NyAxLjU0NC4wMTEgMy43ODEtLjE3NCA2Ljk2MS0uODMxIDYuMjc0LTEuMjk1IDguMTA5IDIuMDY5IDguNjA3IDMuNTc1IDEuOTk1IDYuMDQyLTYuNjc3IDEwLjYwOC05LjM4MiAxMS44NjQtMy40NjYgMS42MDktOS4xMTcgMi41ODktMTMuNzQ1IDIuMzc3bC0uMjAyLS4wMTMtMS4yMTYtLjEwNy0uMTIgMS4wMTQtLjExNi45OTFjLS4zMTEgMTEuOTk5LTIuMDI1IDE5LjU5OC01LjU1MiAyNC42MTktMy42OTcgNS4yNjQtOC44MzUgNi43MzktMTMuMzYxIDcuNzA5LTEuNTQ0LjMzLTIuOTQ3LjQ3NC00LjIxOS40NzR6bS05LjE5LTQzLjY3MWMyLjgxOSAyLjI1NiAzLjA2NiA2LjUwMSAzLjI4NyAxNC40MzQuMDI4Ljk5LjA1NCAxLjkyNy4wODkgMi44MDIuMTA2IDIuNjUuMzU1IDguODU1IDEuMzI3IDExLjQ3Ny4xMzcuMzcxLjI2Ljc0Ny4zOSAxLjE0NiAxLjA4MyAzLjMxNiAxLjYyNiA0Ljk3OSA2LjMwOSAzLjk3OCAzLjkzMS0uODQzIDUuOTUyLTEuNTk5IDcuNTM0LTMuODUxIDIuMjk5LTMuMjc0IDMuNTg1LTkuODYgMy44MjEtMTkuNTc1bDQuNzgzLjExNi00Ljc1LS41Ny4xNC0xLjE4NmMuNDU1LTMuOTEuNzgzLTYuNzM0IDMuMzk2LTguNjAyIDIuMDk3LTEuNDk4IDQuNDg2LTEuMzUzIDYuMzg5LTEuMDEtMi4wOTEtMS41OC0yLjY2OS0zLjQzMy0yLjgyMy00LjE5M2wtLjM5OS0xLjk2NSAxLjEyMS0xLjY2M2M2LjQ1Ny05LjU4IDExLjc4MS0yMS4zNTQgMTQuNjA5LTMyLjMwNCAyLjkwNi0xMS4yNTEgMi4wMi0xNy4yMjYgMS4xMzQtMTguMzU2LTExLjcyOS0xNC45ODctMzIuMDY4LTguNzk5LTM0LjE5Mi04LjA5N2wtLjM1OS4xOTQtMS44LjMzNS0uOTIyLS4xOTFjLTIuNTQyLS41MjgtNS4zNjYtLjgyLTguMzkzLS44NjktNC43NTYtLjA4LTguNTkzIDEuMDQ0LTExLjczOSAzLjQzMWwtMi4xODMgMS42NTUtMi41MzMtMS4wNDNjLTUuNDEyLTIuMjEzLTIxLjMwOC02LjY2Mi0yOS42OTYtLjcyMS00LjY1NiAzLjI5OC02Ljc3NyA5Ljc2LTYuMzA1IDE5LjIwNy4xNTYgMy4xMTkgMi4yNzUgMTQuOTI2IDUuNzcxIDI2LjM3NyA0LjgzMSAxNS44MjUgOS4yMjEgMjEuMDgyIDExLjA1NCAyMS42OTMuMzIuMTA4IDEuMTUtLjUzNyAxLjk3Ni0xLjUyOWEyNzAuNzA4IDI3MC43MDggMCAwMTEwLjY5NC0xMi4wN2wyLjc3LTIuOTE1IDMuMzQ5IDIuMjI1YzEuMzUuODk3IDIuODM5IDEuNDA2IDQuMzY4IDEuNTAybDcuOTg3LTYuODEyLTEuMTU3IDExLjgwOGMtLjAyNi4yNjUtLjAzOS42MjYuMDY1IDEuMjk2bC4zNDggMi4yMzgtMS41MSAxLjY4OC0uMTc0LjE5NiA0LjM4OCAyLjAyNSAxLjgzNi0yLjMwMXoiLz48cGF0aCBmaWxsPSIjMzM2NzkxIiBkPSJNMTE1LjczMSA3Ny40NGMtMTMuOTI1IDIuODczLTE0Ljg4Mi0xLjg0Mi0xNC44ODItMS44NDIgMTQuNzAzLTIxLjgxNiAyMC44NDktNDkuNTEgMTUuNTQ1LTU2LjI4N0MxMDEuOTI0LjgyMyA3Ni44NzUgOS41NjYgNzYuNDU3IDkuNzkzbC0uMTM1LjAyNGMtMi43NTEtLjU3MS01LjgzLS45MTEtOS4yOTEtLjk2Ny02LjMwMS0uMTAzLTExLjA4IDEuNjUyLTE0LjcwNyA0LjQwMiAwIDAtNDQuNjg0LTE4LjQwOC00Mi42MDYgMjMuMTUxLjQ0MiA4Ljg0MiAxMi42NzIgNjYuODk5IDI3LjI2IDQ5LjM2MyA1LjMzMi02LjQxMiAxMC40ODMtMTEuODM0IDEwLjQ4My0xMS44MzQgMi41NTkgMS42OTkgNS42MjIgMi41NjcgOC44MzMgMi4yNTVsLjI1LS4yMTJjLS4wNzguNzk2LS4wNDIgMS41NzUuMSAyLjQ5Ny0zLjc1OCA0LjE5OS0yLjY1NCA0LjkzNi0xMC4xNjcgNi40ODItNy42MDIgMS41NjYtMy4xMzYgNC4zNTUtLjIyIDUuMDg0IDMuNTM0Ljg4NCAxMS43MTIgMi4xMzYgMTcuMjM3LTUuNTk4bC0uMjIxLjg4MmMxLjQ3MyAxLjE4IDIuNTA3IDcuNjcyIDIuMzM0IDEzLjU1Ny0uMTc0IDUuODg1LS4yOSA5LjkyNi44NzEgMTMuMDgyIDEuMTYgMy4xNTYgMi4zMTYgMTAuMjU2IDEyLjE5MiA4LjE0IDguMjUyLTEuNzY4IDEyLjUyOC02LjM1MSAxMy4xMjQtMTMuOTk1LjQyMi01LjQzNSAxLjM3Ny00LjYzMSAxLjQzOC05LjQ5bC43NjctMi4zYy44ODQtNy4zNjcuMTQtOS43NDMgNS4yMjUtOC42MzhsMS4yMzUuMTA4YzMuNzQyLjE3IDguNjM5LS42MDIgMTEuNTE0LTEuOTM4IDYuMTktMi44NzEgOS44NjEtNy42NjcgMy43NTgtNi40MDh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTc1Ljk1NyAxMjIuMzA3Yy04LjIzMiAwLTEwLjg0LTYuNTE5LTExLjkwNy05LjE4NS0xLjU2Mi0zLjkwNy0xLjg5OS0xOS4wNjktMS41NTEtMzEuNTAzYTEuNTkgMS41OSAwIDAxMS42NC0xLjU1IDEuNTk0IDEuNTk0IDAgMDExLjU1IDEuNjM5Yy0uNDAxIDE0LjM0MS4xNjggMjcuMzM3IDEuMzI0IDMwLjIyOSAxLjgwNCA0LjUwOSA0LjU0IDguNDUzIDEyLjI3NSA2Ljc5NiA3LjM0My0xLjU3NSAxMC4wOTMtNC4zNTkgMTEuMzE4LTExLjQ2Ljk0LTUuNDQ5IDIuNzk5LTIwLjk1MSAzLjAyOC0yNC4wMWExLjU5MyAxLjU5MyAwIDAxMS43MS0xLjQ3MiAxLjU5NyAxLjU5NyAwIDAxMS40NzIgMS43MWMtLjIzOSAzLjE4NS0yLjA4OSAxOC42NTctMy4wNjUgMjQuMzE1LTEuNDQ2IDguMzg3LTUuMTg1IDEyLjE5MS0xMy43OTQgMTQuMDM3LTEuNDYzLjMxMy0yLjc5Mi40NTMtNCAuNDU0ek0zMS4zMjEgOTAuNDY2YTYuNzEgNi43MSAwIDAxLTIuMTE2LS4zNWMtNS4zNDctMS43ODQtMTAuNDQtMTAuNDkyLTE1LjEzOC0yNS44ODUtMy41NzYtMTEuNzE3LTUuODQyLTIzLjk0Ny02LjA0MS0yNy45MjItLjU4OS0xMS43ODQgMi40NDUtMjAuMTIxIDkuMDItMjQuNzc4IDEzLjAwNy05LjIxNiAzNC44ODgtLjQ0IDM1LjgxMy0uMDYyYTEuNTk2IDEuNTk2IDAgMDEtMS4yMDcgMi45NTVjLS4yMTEtLjA4Ni0yMS4xOTMtOC40OTItMzIuNzY4LS4yODUtNS42MjIgMy45ODYtOC4yMDMgMTEuMzkyLTcuNjcyIDIyLjAxMS4xNjcgMy4zNDkgMi4yODQgMTUuMjg1IDUuOTA2IDI3LjE0OSA0LjE5NCAxMy43NDIgOC45NjcgMjIuNDEzIDEzLjA5NiAyMy43OS42NDguMjE2IDIuNjIuODczIDUuNDM5LTIuNTE3QTI0NS4yNzIgMjQ1LjI3MiAwIDAxNDUuODggNzMuMDQ2YTEuNTk2IDEuNTk2IDAgMDEyLjMwNCAyLjIwOGMtLjA0OC4wNS00Ljg0NyA1LjA2Ny0xMC4wNzcgMTEuMzU5LTIuNDc3IDIuOTc5LTQuODUxIDMuODUzLTYuNzg2IDMuODUzem02OS40MjktMTMuNDQ1YTEuNTk2IDEuNTk2IDAgMDEtMS4zMjItMi40ODdjMTQuODYzLTIyLjA1NSAyMC4wOC00OC43MDQgMTUuNjEyLTU0LjQxNC01LjYyNC03LjE4Ni0xMy41NjUtMTAuOTM5LTIzLjYwNC0xMS4xNTYtNy40MzMtLjE2LTEzLjM0MSAxLjczOC0xNC4zMDcgMi4wNjlsLS4yNDMuMDk5Yy0uOTcxLjMwNS0xLjcxNi0uMjI3LTEuOTk3LS44NDlhMS42IDEuNiAwIDAxLjYzMS0yLjAyNWMuMDQ2LS4wMjcuMTkyLS4wODkuNDI5LS4xNzZsLS4wMjEuMDA2LjAyMS0uMDA3YzEuNjQxLS42MDEgNy42MzktMi40IDE1LjA2OC0yLjMxNSAxMS4xMDguMTE4IDIwLjI4NCA0LjQwMSAyNi41MzQgMTIuMzg4IDIuOTU3IDMuNzc5IDIuOTY0IDEyLjQ4NS4wMTkgMjMuODg3LTMuMDAyIDExLjYyNS04LjY1MSAyNC4xMTgtMTUuNDk3IDM0LjI3Ny0uMzA2LjQ1Ny0uODEuNzAzLTEuMzIzLjcwM3ptLjc2IDEwLjIxYy0yLjUzOCAwLTQuODEzLS4zNTgtNi4xNzUtMS4xNzQtMS40LS44MzktMS42NjctMS45NzktMS43MDItMi41ODQtLjM4Mi02LjcxIDMuMzItNy44NzggNS4yMDgtOC40MTEtLjI2My0uMzk4LS42MzctLjg2Ni0xLjAyNC0xLjM0OS0xLjEwMS0xLjM3Ni0yLjYwOS0zLjI2LTMuNzcxLTYuMDc4LS4xODItLjQ0LS43NTItMS40NjMtMS40MTItMi42NDgtMy41NzktNi40MTgtMTEuMDI2LTE5Ljc3My02LjI0Mi0yNi42MTIgMi4yMTQtMy4xNjUgNi42MjMtNC40MTEgMTMuMTE5LTMuNzE2Qzk3LjYgMjguODM3IDg4LjUgMTAuNjI1IDY2LjkwNyAxMC4yNzFjLTYuNDk0LS4xMDgtMTEuODIgMS44ODktMTUuODIyIDUuOTMtOC45NiA5LjA0OS04LjYzNiAyNS40MjItOC42MzEgMjUuNTg2YTEuNTk1IDEuNTk1IDAgMTEtMy4xOS4wODRjLS4wMi0uNzI3LS4zNTQtMTcuOTA5IDkuNTU0LTI3LjkxNkM1My40NTUgOS4yNzIgNTkuNTU5IDYuOTYgNjYuOTYgNy4wODFjMTMuODE0LjIyNyAyMi43MDYgNy4yNSAyNy43MzIgMTMuMTAxIDUuNDc5IDYuMzc3IDguMTY1IDEzLjQxMSA4LjM4NiAxNS43NTkuMTY1IDEuNzQ2LTEuMDg4IDIuMDk1LTEuMzQxIDIuMTQ3bC0uNTc2LjAxM2MtNi4zNzUtMS4wMjEtMTAuNDY1LS4zMTItMTIuMTU2IDIuMTA0LTMuNjM5IDUuMjAxIDMuNDA2IDE3LjgzNCA2LjQxNCAyMy4yMjkuNzY4IDEuMzc2IDEuMzIyIDIuMzcxIDEuNTc2IDIuOTg1Ljk4OCAyLjM5NiAyLjI3NyA0LjAwNiAzLjMxMiA1LjMuOTExIDEuMTM4IDEuNyAyLjEyNSAxLjk4MiAzLjI4My4xMzEuMjMgMS45OSAyLjk4IDEzLjAyMS43MDMgMi43NjUtLjU3IDQuNDIzLS4wODMgNC45MyAxLjQ1Ljk5NyAzLjAxNS00LjU5NyA2LjUzMi03LjY5NCA3Ljk3LTIuNzc1IDEuMjktNy4yMDQgMi4xMDYtMTEuMDM2IDIuMTA2em0tNC42OTYtNC4wMjFjLjM1LjM1MyAyLjEwMS45NjIgNS43MjcuODA2IDMuMjI0LS4xMzggNi42MjQtLjgzOSA4LjY2NC0xLjc4NiAyLjYwOS0xLjIxMiA0LjM1MS0yLjU2NyA1LjI1My0zLjQ5MmwtLjUuMDkyYy03LjA1MyAxLjQ1Ni0xMi4wNDIgMS4yNjItMTQuODI4LS41NzdhNi4xNjIgNi4xNjIgMCAwMS0uNTQtLjQwMWMtLjMwMi4xMTktLjU4MS4xOTctLjc4LjI1My0xLjU4LjQ0My0zLjIxNC45MDItMi45OTYgNS4xMDV6bS00NS41NjIgOC45MTVjLTEuNzUyIDAtMy41OTYtLjIzOS01LjQ3OS0uNzEtMS45NTEtLjQ4OC01LjI0LTEuOTU3LTUuMTktNC4zNy4wNTctMi43MDcgMy45OTQtMy41MTkgNS40NzYtMy44MjQgNS4zNTQtMS4xMDMgNS43MDMtMS41NDUgNy4zNzYtMy42Ny40ODgtLjYxOSAxLjA5NS0xLjM5IDEuOTIzLTIuMzE0IDEuMjI5LTEuMzc2IDIuNTcyLTIuMDczIDMuOTkyLTIuMDczLjk4OSAwIDEuOC4zMzUgMi4zMzYuNTU4IDEuNzA4LjcwOCAzLjEzMyAyLjQyIDMuNzE5IDQuNDY3LjUyOSAxLjg0Ny4yNzYgMy42MjUtLjcxIDUuMDA2LTMuMjM3IDQuNTMzLTcuODg2IDYuOTMtMTMuNDQzIDYuOTN6bS03LjIyMi00Ljk0M2MuNDgxLjM3MiAxLjQ0NS44NjkgMi41MTggMS4xMzcgMS42MzEuNDA4IDMuMjEzLjYxNSA0LjcwNS42MTUgNC41NDYgMCA4LjE5Ni0xLjg4MiAxMC44NDctNS41OTQuNTUzLS43NzQuMzg3LTEuNzU3LjIzOS0yLjI3NC0uMzEtMS4wODMtMS4wOC0yLjA2OC0xLjg3My0yLjM5Ny0uNDMtLjE3OC0uNzg3LS4zMTQtMS4xMTUtLjMxNC0uMTc2IDAtLjcxMiAwLTEuNjE0IDEuMDA5YTQxLjE0NiA0MS4xNDYgMCAwMC0xLjc5NCAyLjE2MmMtMi4wODQgMi42NDYtMy4wMzkgMy41NDQtOS4yMzkgNC44MjEtMS41MTMuMzEtMi4yODkuNjI2LTIuNjc0LjgzNXptMTIuMjY5LTcuMzZhMS41OTYgMS41OTYgMCAwMS0xLjU3NS0xLjM1NCA4LjIxOCA4LjIxOCAwIDAxLS4wOC0uNzk5Yy00LjA2NC0uMDc2LTcuOTg1LTEuODItMTAuOTYyLTQuOTI2LTMuNzY0LTMuOTI3LTUuNDc3LTkuMzY4LTQuNjk5LTE0LjkyNy44NDUtNi4wMzcuNTI5LTExLjM2Ni4zNTktMTQuMjI5LS4wNDctLjc5Ni0uMDgxLTEuMzcxLS4wNzktMS43NjkuMDAzLS41MDUuMDEzLTEuODQ0IDQuNDg5LTQuMTEzIDEuNTkyLS44MDcgNC43ODQtMi4yMTUgOC4yNzEtMi41NzYgNS43NzctLjU5NyA5LjU4NSAxLjk3NiAxMC43MjUgNy4yNDYgMy4wNzcgMTQuMjI4LjI0NCAyMC41MjEtMS44MjUgMjUuMTE3LS4zODUuODU2LS43NDkgMS42NjQtMS4wNCAyLjQ0N2wtLjI1Ny42OWMtMS4wOTMgMi45MzEtMi4wMzggNS40NjMtMS43NDggNy4zNTRhMS41OTUgMS41OTUgMCAwMS0xLjMzNSAxLjgxOWwtLjI0NC4wMnpNNDIuNDY0IDQyLjI2bC4wNjIgMS4xMzljLjE3NiAyLjk3NC41MDQgOC41MDgtLjM4NCAxNC44Ni0uNjQxIDQuNTg1Ljc1OSA5LjA2IDMuODQzIDEyLjI3NiAyLjQzNyAyLjU0MiA1LjY0NCAzLjk0NSA4Ljk0IDMuOTQ1aC4wNjhjLjM2OS0xLjU1NS45ODItMy4xOTcgMS42NDItNC45NjZsLjI1NS0uNjg2Yy4zMjktLjg4NC43MTQtMS43NCAxLjEyMi0yLjY0NiAxLjk5MS00LjQyNCA0LjQ3LTkuOTMxIDEuNjE1LTIzLjEzMi0uNTY1LTIuNjE1LTEuOTM2LTQuMTI4LTQuMTg5LTQuNjI3LTQuNjI4LTEuMDIyLTExLjUyNSAyLjQ1OS0xMi45NzQgMy44Mzd6bTkuNjMtLjY3N2MtLjA4LjU2NCAxLjAzMyAyLjA3IDIuNDg1IDIuMjcxIDEuNDQ5LjIwMyAyLjY4OS0uOTc1IDIuNzY4LTEuNTM5LjA3OS0uNTY0LTEuMDMzLTEuMTg2LTIuNDg1LTEuMzg4LTEuNDUxLS4yMDItMi42OTEuMDkyLTIuNzY4LjY1NnptMi44MTggMi44MjZsLS40MDctLjAyOGMtLjktLjEyNS0xLjgxLS42OTItMi40MzMtMS41MTgtLjIxOS0uMjktLjU3Ni0uODUyLS41MDUtMS4zNTQuMTAxLS43MzYuOTk5LTEuMTc3IDIuNC0xLjE3Ny4zMTMgMCAuNjM5LjAyMy45NjcuMDY5Ljc2Ni4xMDYgMS40NzcuMzI3IDIuMDAyLjYyLjkxLjUwOC45NzcgMS4wNzUuOTM2IDEuMzY4LS4xMTIuODEzLTEuNDA1IDIuMDItMi45NiAyLjAyem0tMi4yODktMi43MzJjLjA0NS4zNDguOTA3IDEuNDk2IDIuMDI5IDEuNjUxbC4yNjEuMDE4YzEuMDM2IDAgMS44MS0uODE1IDEuOTAxLTEuMDgyLS4wOTYtLjE4Mi0uNzYyLS42MzQtMi4wMjUtLjgxYTUuODIzIDUuODIzIDAgMDAtLjgyMS0uMDU5Yy0uODEyIDAtMS4yNDMuMTgzLTEuMzQ1LjI4MnptNDMuNjA1LTEuMjQ1Yy4wNzkuNTY0LTEuMDMzIDIuMDctMi40ODQgMi4yNzItMS40NS4yMDItMi42OTEtLjk3NS0yLjc3MS0xLjUzOS0uMDc2LS41NjQgMS4wMzYtMS4xODcgMi40ODYtMS4zODggMS40NS0uMjAzIDIuNjg5LjA5MiAyLjc2OS42NTV6bS0yLjgxOSAyLjU2Yy0xLjM5NiAwLTIuNjAxLTEuMDg2LTIuNy0xLjc5MS0uMTE1LS44NDYgMS4yNzgtMS40ODkgMi43MTItMS42ODguMzE2LS4wNDQuNjI5LS4wNjYuOTMtLjA2NiAxLjIzOCAwIDIuMDU4LjM2MyAyLjE0Ljk0OS4wNTMuMzc5LS4yMzguOTY0LS43MzkgMS40OTItLjMzMS4zNDctMS4wMjYuOTQ4LTEuOTczIDEuMDc5bC0uMzcuMDI1em0uOTQzLTMuMDEzYy0uMjc2IDAtLjU2NC4wMjEtLjg1Ni4wNjEtMS40NDEuMjAxLTIuMzAxLjc3OS0yLjI1OSAxLjA4OS4wNDguMzQxLjk2OCAxLjMzMiAyLjE3MyAxLjMzMmwuMjk3LS4wMjFjLjc4Ny0uMTA5IDEuMzc4LS42MjMgMS42Ni0uOTE5LjQ0My0uNDY1LjYxOS0uOTAzLjU5OC0xLjA1Mi0uMDI4LS4xOTgtLjU2LS40OS0xLjYxMy0uNDl6bTMuOTY1IDMyLjg0M2ExLjU5NCAxLjU5NCAwIDAxLTEuMzI0LTIuNDgzYzMuMzk4LTUuMDc1IDIuNzc2LTEwLjI1IDIuMTc1LTE1LjI1NS0uMjU3LTIuMTMyLS41MjEtNC4zMzctLjQ1My02LjQ1My4wNy0yLjE3Ny4zNDctMy45NzMuNjE0LTUuNzEuMzE3LTIuMDU4LjYxNy00LjAwMi40OTMtNi4zMWExLjU5NSAxLjU5NSAwIDExMy4xODYtLjE3MmMuMTQyIDIuNjM4LS4xOTcgNC44MzgtLjUyNSA2Ljk2Ny0uMjUzIDEuNjQzLS41MTUgMy4zNDItLjU3OCA1LjMyNy0uMDYxIDEuODc0LjE3OCAzLjg2NC40MzEgNS45Ny42NCA1LjMyMiAxLjM2NSAxMS4zNTQtMi42OTEgMTcuNDExYTEuNTk2IDEuNTk2IDAgMDEtMS4zMjguNzA4eiIvPjwvc3ZnPg=="],
          title: "PostgreSQL",
          desc: "Integridade transacional para entidades fixas"
        },
        {
          step: "03 • DOCUMENTOS (NOSQL)",
          idleStatus: "● BSON OK",
          activeStatus: "⚡ INSERINDO DOCUMENTO",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzQzOTkzNCIgZD0iTTg4LjAzOCA0Mi44MTJjMS42MDUgNC42NDMgMi43NjEgOS4zODMgMy4xNDEgMTQuMjk2LjQ3MiA2LjA5NS4yNTYgMTIuMTQ3LTEuMDI5IDE4LjE0Mi0uMDM1LjE2NS0uMTA5LjMyLS4xNjQuNDgtLjQwMy4wMDEtLjgxNC0uMDQ5LTEuMjA4LjAxMi0zLjMyOS41MjMtNi42NTUgMS4wNjUtOS45ODEgMS42MDQtMy40MzguNTU3LTYuODgxIDEuMDkyLTEwLjMxMyAxLjY4Ny0xLjIxNi4yMS0yLjcyMS0uMDQxLTMuMjEyIDEuNjQxLS4wMTQuMDQ2LS4xNTQuMDU0LS4yMzUuMDhsLjE2Ni0xMC4wNTEtLjE2OS0yNC4yNTIgMS42MDItLjI3NWMyLjYyLS40MjkgNS4yNC0uODY0IDcuODYyLTEuMjgxIDMuMTI5LS40OTcgNi4yNjEtLjk4IDkuMzkyLTEuNDY1IDEuMzgxLS4yMTUgMi43NjQtLjQxMiA0LjE0OC0uNjE4eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNDVBNTM4IiBkPSJNNjEuNzI5IDExMC4wNTRjLTEuNjktMS40NTMtMy40MzktMi44NDItNS4wNTktNC4zNy04LjcxNy04LjIyMi0xNS4wOTMtMTcuODk5LTE4LjIzMy0yOS41NjYtLjg2NS0zLjIxMS0xLjQ0Mi02LjQ3NC0xLjYyNy05Ljc5Mi0uMTMtMi4zMjItLjMxOC00LjY2NS0uMTU0LTYuOTc1LjQzNy02LjE0NCAxLjMyNS0xMi4yMjkgMy4xMjctMTguMTQ3bC4wOTktLjEzOGMuMTc1LjIzMy40MjcuNDM5LjUxNi43MDIgMS43NTkgNS4xOCAzLjUwNSAxMC4zNjQgNS4yNDIgMTUuNTUxIDUuNDU4IDE2LjMgMTAuOTA5IDMyLjYwNCAxNi4zNzYgNDguOS4xMDcuMzE4LjM4NC41NzkuNTgzLjg2NmwtLjg3IDIuOTY5eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNDZBMDM3IiBkPSJNODguMDM4IDQyLjgxMmMtMS4zODQuMjA2LTIuNzY4LjQwMy00LjE0OS42MTYtMy4xMzEuNDg1LTYuMjYzLjk2OC05LjM5MiAxLjQ2NS0yLjYyMi40MTctNS4yNDIuODUyLTcuODYyIDEuMjgxbC0xLjYwMi4yNzUtLjAxMi0xLjA0NWMtLjA1My0uODU5LS4xNDQtMS43MTctLjE1NC0yLjU3Ni0uMDY5LTUuNDc4LS4xMTItMTAuOTU2LS4xOC0xNi40MzQtLjA0Mi0zLjQyOS0uMTA1LTYuODU3LS4xNzUtMTAuMjg1LS4wNDMtMi4xMy0uMDg5LTQuMjYxLS4xODUtNi4zODgtLjA1Mi0xLjE0My0uMjM2LTIuMjgtLjMxMS0zLjQyMy0uMDQyLS42NTcuMDE2LTEuMzE5LjAyOS0xLjk3OS44MTcgMS41ODMgMS42MTYgMy4xNzggMi40NTYgNC43NDkgMS4zMjcgMi40ODQgMy40NDEgNC4zMTQgNS4zNDQgNi4zMTEgNy41MjMgNy44OTIgMTIuODY0IDE3LjA2OCAxNi4xOTMgMjcuNDMzeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNDA5NDMzIiBkPSJNNjUuMDM2IDgwLjc1M2MuMDgxLS4wMjYuMjIyLS4wMzQuMjM1LS4wOC40OTEtMS42ODIgMS45OTYtMS40MzEgMy4yMTItMS42NDEgMy40MzItLjU5NCA2Ljg3NS0xLjEzIDEwLjMxMy0xLjY4NyAzLjMyNi0uNTM5IDYuNjUyLTEuMDgxIDkuOTgxLTEuNjA0LjM5NC0uMDYyLjgwNS0uMDExIDEuMjA4LS4wMTItLjYyMiAyLjIyLTEuMTEyIDQuNDg4LTEuOTAxIDYuNjQ3LS44OTYgMi40NDktMS45OCA0LjgzOS0zLjEzMSA3LjE4MmE0OS4xNDIgNDkuMTQyIDAgMDEtNi4zNTMgOS43NjNjLTEuOTE5IDIuMzA4LTQuMDU4IDQuNDQxLTYuMjAyIDYuNTQ4LTEuMTg1IDEuMTY1LTIuNTgyIDIuMTE0LTMuODgyIDMuMTYxbC0uMzM3LS4yMy0xLjIxNC0xLjAzOC0xLjI1Ni0yLjc1M2E0MS40MDIgNDEuNDAyIDAgMDEtMS4zOTQtOS44MzhsLjAyMy0uNTYxLjE3MS0yLjQyNmMuMDU3LS44MjguMTMzLTEuNjU1LjE2OC0yLjQ4NS4xMjktMi45ODIuMjQxLTUuOTY0LjM1OS04Ljk0NnoiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzRGQUE0MSIgZD0iTTY1LjAzNiA4MC43NTNjLS4xMTggMi45ODItLjIzIDUuOTY0LS4zNTcgOC45NDctLjAzNS44My0uMTExIDEuNjU3LS4xNjggMi40ODVsLS43NjUuMjg5Yy0xLjY5OS01LjAwMi0zLjM5OS05Ljk1MS01LjA2Mi0xNC45MTMtMi43NS04LjIwOS01LjQ2Ny0xNi40MzEtOC4yMTMtMjQuNjQyYTQ0OTguODg3IDQ0OTguODg3IDAgMDAtNi43LTE5Ljg2N2MtLjEwNS0uMzEtLjQwNy0uNTUyLS42MTctLjgyNmw0Ljg5Ni05LjAwMmMuMTY4LjI5Mi4zOS41NjUuNDk2Ljg3OWE2MTY3LjQ3NiA2MTY3LjQ3NiAwIDAxNi43NjggMjAuMTE4YzIuOTE2IDguNzMgNS44MTQgMTcuNDY3IDguNzI4IDI2LjE5OC4xMTYuMzQ5LjMwOC42NzEuNDkxIDEuMDYybC42Ny0uNzgtLjE2NyAxMC4wNTJ6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiM0QUE3M0MiIGQ9Ik00My4xNTUgMzIuMjI3Yy4yMS4yNzQuNTExLjUxNi42MTcuODI2YTQ0OTguODg3IDQ0OTguODg3IDAgMDE2LjcgMTkuODY3YzIuNzQ2IDguMjExIDUuNDYzIDE2LjQzMyA4LjIxMyAyNC42NDIgMS42NjIgNC45NjEgMy4zNjIgOS45MTEgNS4wNjIgMTQuOTEzbC43NjUtLjI4OS0uMTcxIDIuNDI2LS4xNTUuNTU5Yy0uMjY2IDIuNjU2LS40OSA1LjMxOC0uODE0IDcuOTY4LS4xNjMgMS4zMjgtLjUwOSAyLjYzMi0uNzcyIDMuOTQ3LS4xOTgtLjI4Ny0uNDc2LS41NDgtLjU4My0uODY2LTUuNDY3LTE2LjI5Ny0xMC45MTgtMzIuNi0xNi4zNzYtNDguOWEzODg4Ljk3MiAzODg4Ljk3MiAwIDAwLTUuMjQyLTE1LjU1MWMtLjA4OS0uMjYzLS4zNC0uNDY5LS41MTYtLjcwMmwzLjI3Mi04Ljg0eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNTdBRTQ3IiBkPSJNNjUuMjAyIDcwLjcwMmwtLjY3Ljc4Yy0uMTgzLS4zOTEtLjM3NS0uNzE0LS40OTEtMS4wNjItMi45MTMtOC43MzEtNS44MTItMTcuNDY4LTguNzI4LTI2LjE5OGE2MTY3LjQ3NiA2MTY3LjQ3NiAwIDAwLTYuNzY4LTIwLjExOGMtLjEwNS0uMzE0LS4zMjctLjU4OC0uNDk2LS44NzlsNi4wNTUtNy45NjVjLjE5MS4yNTUuNDYzLjQ4Mi41NjIuNzY5IDEuNjgxIDQuOTIxIDMuMzQ3IDkuODQ4IDUuMDAzIDE0Ljc3OCAxLjU0NyA0LjYwNCAzLjA3MSA5LjIxNSA0LjYzNiAxMy44MTMuMTA1LjMwOC40Ny41MjYuNzE0Ljc4NmwuMDEyIDEuMDQ1Yy4wNTggOC4wODIuMTE1IDE2LjE2Ny4xNzEgMjQuMjUxeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNjBCMjRGIiBkPSJNNjUuMDIxIDQ1LjQwNGMtLjI0NC0uMjYtLjYwOS0uNDc4LS43MTQtLjc4Ni0xLjU2NS00LjU5OC0zLjA4OS05LjIwOS00LjYzNi0xMy44MTMtMS42NTYtNC45My0zLjMyMi05Ljg1Ni01LjAwMy0xNC43NzgtLjA5OS0uMjg3LS4zNzEtLjUxNC0uNTYyLS43NjkgMS45NjktMS45MjggMy44NzctMy45MjUgNS45MjUtNS43NjQgMS44MjEtMS42MzQgMy4yODUtMy4zODYgMy4zNTItNS45NjguMDAzLS4xMDcuMDU5LS4yMTQuMTQ1LS41MTRsLjUxOSAxLjMwNmMtLjAxMy42NjEtLjA3MiAxLjMyMi0uMDI5IDEuOTc5LjA3NSAxLjE0My4yNTkgMi4yOC4zMTEgMy40MjMuMDk2IDIuMTI3LjE0MiA0LjI1OC4xODUgNi4zODguMDY5IDMuNDI4LjEzMiA2Ljg1Ni4xNzUgMTAuMjg1LjA2NyA1LjQ3OC4xMTEgMTAuOTU2LjE4IDE2LjQzNC4wMDguODYxLjA5OCAxLjcxOC4xNTIgMi41Nzd6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNBOUFBODgiIGQ9Ik02Mi41OTggMTA3LjA4NWMuMjYzLTEuMzE1LjYwOS0yLjYyLjc3Mi0zLjk0Ny4zMjUtMi42NDkuNTQ4LTUuMzEyLjgxNC03Ljk2OGwuMDY2LS4wMS4wNjYuMDExYTQxLjQwMiA0MS40MDIgMCAwMDEuMzk0IDkuODM4Yy0uMTc2LjIzMi0uNDI1LjQzOS0uNTE4LjcwMS0uNzI3IDIuMDUtMS40MTIgNC4xMTYtMi4xNDMgNi4xNjYtLjEuMjgtLjM3OC40OTgtLjU3NC43NDRsLS43NDctMi41NjYuODctMi45Njl6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNCNkI1OTgiIGQ9Ik02Mi40NzYgMTEyLjYyMWMuMTk2LS4yNDYuNDc1LS40NjQuNTc0LS43NDQuNzMxLTIuMDUgMS40MTctNC4xMTUgMi4xNDMtNi4xNjYuMDkzLS4yNjIuMzQxLS40NjkuNTE4LS43MDFsMS4yNTUgMi43NTRjLS4yNDguMzUyLS41OS42NjktLjcyOCAxLjA2MWwtMi40MDQgNy4wNTljLS4wOTkuMjgzLS40MzcuNDgzLS42NjMuNzIybC0uNjk1LTMuOTg1eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjQzJDMUE3IiBkPSJNNjMuMTcxIDExNi42MDVjLjIyNy0uMjM4LjU2NC0uNDM5LjY2My0uNzIybDIuNDA0LTcuMDU5Yy4xMzctLjM5MS40OC0uNzA5LjcyOC0xLjA2MWwxLjIxNSAxLjAzN2MtLjU4Ny41OC0uOTEzIDEuMjUtLjcxNyAyLjA5N2wtLjM2OSAxLjIwOGMtLjE2OC4yMDctLjQxMS4zODctLjQ5NC42MjQtLjgzOSAyLjQwMy0xLjY0IDQuODE5LTIuNDg1IDcuMjIyLS4xMDcuMzA1LS40MDQuNTQ0LS42MTQuODEyLS4xMDktMS4zODctLjIyLTIuNzcxLS4zMzEtNC4xNTh6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNDRUNEQjciIGQ9Ik02My41MDMgMTIwLjc2M2MuMjA5LS4yNjkuNTA2LS41MDguNjE0LS44MTIuODQ1LTIuNDAyIDEuNjQ2LTQuODE4IDIuNDg1LTcuMjIyLjA4My0uMjM2LjMyNS0uNDE3LjQ5NC0uNjI0bC0uNTA5IDUuNTQ1Yy0uMTM2LjE1Ny0uMzMzLjI5NC0uMzk4LjQ3Ny0uNTc1IDEuNjE0LTEuMTE3IDMuMjQtMS42OTQgNC44NTQtLjExOS4zMzMtLjM0Ny42MjctLjUyNS45MzgtLjE1OC0uMjA3LS40NDEtLjQwNy0uNDU0LS42MjMtLjA1MS0uODQxLS4wMTYtMS42ODgtLjAxMy0yLjUzM3oiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iI0RCREFDNyIgZD0iTTYzLjk2OSAxMjMuOTE5Yy4xNzgtLjMxMi40MDYtLjYwNi41MjUtLjkzOC41NzgtMS42MTMgMS4xMTktMy4yMzkgMS42OTQtNC44NTQuMDY1LS4xODMuMjYzLS4zMTkuMzk4LS40NzdsLjAxMiAzLjY0LTEuMjE4IDMuMTI0LTEuNDExLS40OTV6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNFQkU5REMiIGQ9Ik02NS4zOCAxMjQuNDE1bDEuMjE4LTMuMTI0LjI1MSAzLjY5Ni0xLjQ2OS0uNTcyeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjQ0VDREI3IiBkPSJNNjcuNDY0IDExMC44OThjLS4xOTYtLjg0Ny4xMjktMS41MTguNzE3LTIuMDk3bC4zMzcuMjMtMS4wNTQgMS44Njd6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiM0RkFBNDEiIGQ9Ik02NC4zMTYgOTUuMTcybC0uMDY2LS4wMTEtLjA2Ni4wMS4xNTUtLjU1OS0uMDIzLjU2eiIvPjwvc3ZnPg=="],
          title: "MongoDB",
          desc: "Esquema flexível para metadados dinâmicos"
        }
      ],
      en: [
        {
          step: "01 • APPLICATION",
          idleStatus: "● ROUTER OK",
          activeStatus: "⚡ VALIDATING PAYLOAD",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48bGluZWFyR3JhZGllbnQgaWQ9InB5dGhvbi1vcmlnaW5hbC1hIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjcwLjI1MiIgeTE9IjEyMzcuNDc2IiB4Mj0iMTcwLjY1OSIgeTI9IjExNTEuMDg5IiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KC41NjMgMCAwIC0uNTY4IC0yOS4yMTUgNzA3LjgxNykiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzVBOUZENCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzMwNjk5OCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIyMDkuNDc0IiB5MT0iMTA5OC44MTEiIHgyPSIxNzMuNjIiIHkyPSIxMTQ5LjUzNyIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguNTYzIDAgMCAtLjU2OCAtMjkuMjE1IDcwNy44MTcpIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkQ0M0IiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGRkU4NzMiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGZpbGw9InVybCgjcHl0aG9uLW9yaWdpbmFsLWEpIiBkPSJNNjMuMzkxIDEuOTg4Yy00LjIyMi4wMi04LjI1Mi4zNzktMTEuOCAxLjAwNy0xMC40NSAxLjg0Ni0xMi4zNDYgNS43MS0xMi4zNDYgMTIuODM3djkuNDExaDI0LjY5M3YzLjEzN0gyOS45NzdjLTcuMTc2IDAtMTMuNDYgNC4zMTMtMTUuNDI2IDEyLjUyMS0yLjI2OCA5LjQwNS0yLjM2OCAxNS4yNzUgMCAyNS4wOTYgMS43NTUgNy4zMTEgNS45NDcgMTIuNTE5IDEzLjEyNCAxMi41MTloOC40OTFWNjcuMjM0YzAtOC4xNTEgNy4wNTEtMTUuMzQgMTUuNDI2LTE1LjM0aDI0LjY2NWM2Ljg2NiAwIDEyLjM0Ni01LjY1NCAxMi4zNDYtMTIuNTQ4VjE1LjgzM2MwLTYuNjkzLTUuNjQ2LTExLjcyLTEyLjM0Ni0xMi44MzctNC4yNDQtLjcwNi04LjY0NS0xLjAyNy0xMi44NjYtMS4wMDh6TTUwLjAzNyA5LjU1N2MyLjU1IDAgNC42MzQgMi4xMTcgNC42MzQgNC43MjEgMCAyLjU5My0yLjA4MyA0LjY5LTQuNjM0IDQuNjktMi41NiAwLTQuNjMzLTIuMDk3LTQuNjMzLTQuNjktLjAwMS0yLjYwNCAyLjA3My00LjcyMSA0LjYzMy00LjcyMXoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHBhdGggZmlsbD0idXJsKCNweXRob24tb3JpZ2luYWwtYikiIGQ9Ik05MS42ODIgMjguMzh2MTAuOTY2YzAgOC41LTcuMjA4IDE1LjY1NS0xNS40MjYgMTUuNjU1SDUxLjU5MWMtNi43NTYgMC0xMi4zNDYgNS43ODMtMTIuMzQ2IDEyLjU0OXYyMy41MTVjMCA2LjY5MSA1LjgxOCAxMC42MjggMTIuMzQ2IDEyLjU0NyA3LjgxNiAyLjI5NyAxNS4zMTIgMi43MTMgMjQuNjY1IDAgNi4yMTYtMS44MDEgMTIuMzQ2LTUuNDIzIDEyLjM0Ni0xMi41NDd2LTkuNDEySDYzLjkzOHYtMy4xMzhoMzcuMDEyYzcuMTc2IDAgOS44NTItNS4wMDUgMTIuMzQ4LTEyLjUxOSAyLjU3OC03LjczNSAyLjQ2Ny0xNS4xNzQgMC0yNS4wOTYtMS43NzQtNy4xNDUtNS4xNjEtMTIuNTIxLTEyLjM0OC0xMi41MjFoLTkuMjY4ek03Ny44MDkgODcuOTI3YzIuNTYxIDAgNC42MzQgMi4wOTcgNC42MzQgNC42OTIgMCAyLjYwMi0yLjA3NCA0LjcxOS00LjYzNCA0LjcxOS0yLjU1IDAtNC42MzMtMi4xMTctNC42MzMtNC43MTkgMC0yLjU5NSAyLjA4My00LjY5MiA0LjYzMy00LjY5MnoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAuMjYpIi8+PHJhZGlhbEdyYWRpZW50IGlkPSJweXRob24tb3JpZ2luYWwtYyIgY3g9IjE4MjUuNjc4IiBjeT0iNDQ0LjQ1IiByPSIyNi43NDMiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMCAtLjI0IC0xLjA1NSAwIDUzMi45NzkgNTU3LjU3NikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNCOEI4QjgiIHN0b3Atb3BhY2l0eT0iLjQ5OCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdGN0Y3RiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD48cGF0aCBvcGFjaXR5PSIuNDQ0IiBmaWxsPSJ1cmwoI3B5dGhvbi1vcmlnaW5hbC1jKSIgZD0iTTk3LjMwOSAxMTkuNTk3YzAgMy41NDMtMTQuODE2IDYuNDE2LTMzLjA5MSA2LjQxNi0xOC4yNzYgMC0zMy4wOTItMi44NzMtMzMuMDkyLTYuNDE2IDAtMy41NDQgMTQuODE1LTYuNDE3IDMzLjA5Mi02LjQxNyAxOC4yNzUgMCAzMy4wOTEgMi44NzIgMzMuMDkxIDYuNDE3eiIvPjwvc3ZnPg0K"],
          title: "Python Back-end",
          desc: "Business logic and hybrid persistence routing"
        },
        {
          step: "02 • RELATIONAL (SQL)",
          idleStatus: "● ACID OK",
          activeStatus: "⚡ POSTGRESQL COMMIT",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNOTMuODA5IDkyLjExMmMuNzg1LTYuNTMzLjU1LTcuNDkyIDUuNDE2LTYuNDMzbDEuMjM1LjEwOGMzLjc0Mi4xNyA4LjYzNy0uNjAyIDExLjUxMy0xLjkzOCA2LjE5MS0yLjg3MyA5Ljg2MS03LjY2OCAzLjc1OC02LjQwOS0xMy45MjQgMi44NzMtMTQuODgxLTEuODQyLTE0Ljg4MS0xLjg0MiAxNC43MDMtMjEuODE1IDIwLjg0OS00OS41MDggMTUuNTQzLTU2LjI4Ny0xNC40Ny0xOC40ODktMzkuNTE3LTkuNzQ2LTM5LjkzNi05LjUybC0uMTM0LjAyNWMtMi43NTEtLjU3MS01LjgzLS45MTItOS4yODktLjk2OC02LjMwMS0uMTA0LTExLjA4MiAxLjY1Mi0xNC43MDkgNC40MDIgMCAwLTQ0LjY4My0xOC40MDktNDIuNjA0IDIzLjE1MS40NDIgOC44NDEgMTIuNjcyIDY2Ljg5OCAyNy4yNiA0OS4zNjIgNS4zMzItNi40MTIgMTAuNDg0LTExLjgzNCAxMC40ODQtMTEuODM0IDIuNTU4IDEuNjk5IDUuNjIyIDIuNTY3IDguODM0IDIuMjU1bC4yNDktLjIxMmMtLjA3OC43OTYtLjA0NCAxLjU3NS4wOTkgMi40OTctMy43NTcgNC4xOTktMi42NTMgNC45MzYtMTAuMTY2IDYuNDgyLTcuNjAyIDEuNTY2LTMuMTM2IDQuMzU1LS4yMjEgNS4wODQgMy41MzUuODg0IDExLjcxMiAyLjEzNiAxNy4yMzgtNS41OThsLS4yMi44ODJjMS40NzQgMS4xOCAxLjM3NSA4LjQ3NyAxLjU4MyAxMy42OS4yMDkgNS4yMTQuNTU4IDEwLjA3OSAxLjYyMSAxMi45NDggMS4wNjMgMi44NjggMi4zMTcgMTAuMjU2IDEyLjE5MSA4LjE0IDguMjUyLTEuNzY0IDE0LjU2MS00LjMwOSAxNS4xMzYtMjcuOTg1Ii8+PHBhdGggZD0iTTc1LjQ1OCAxMjUuMjU2Yy00LjM2NyAwLTcuMjExLTEuNjg5LTguOTM4LTMuMzItMi42MDctMi40Ni0zLjY0MS01LjYyOS00LjI1OS03LjUyMmwtLjI2Ny0uNzljLTEuMjQ0LTMuMzU4LTEuNjY2LTguMTkzLTEuOTE2LTE0LjQxOS0uMDM4LS45MzUtLjA2NC0xLjg5OC0uMDkzLTIuOTE5LS4wMjEtLjc0Ny0uMDQ3LTEuNjg0LS4wODUtMi42NjRhMTguOCAxOC44IDAgMDEtNC45NjIgMS41NjhjLTMuMDc5LjUyNi02LjM4OS4zNTYtOS44NC0uNTA3LTIuNDM1LS42MDktNC45NjUtMS44NzEtNi40MDctMy44Mi00LjIwMyAzLjY4MS04LjIxMiAzLjE4Mi0xMC4zOTYgMi40NTMtMy44NTMtMS4yODUtNy4zMDEtNC44OTYtMTAuNTQyLTExLjAzNy0yLjMwOS00LjM3NS00LjU0Mi0xMC4wNzUtNi42MzgtMTYuOTQzLTMuNjUtMTEuOTYtNS45NjktMjQuNTU3LTYuMTc1LTI4LjY5M0M0LjI5MiAyMy42OTggNy43NzcgMTQuNDQgMTUuMjk2IDkuMTI5IDI3LjE1Ny43NTEgNDUuMTI4IDUuNjc4IDUxLjY4IDcuOTE1YzQuNDAyLTIuNjUzIDkuNTgxLTMuOTQ0IDE1LjQzMy0zLjg1MSAzLjE0My4wNTEgNi4xMzYuMzI3IDguOTE2LjgyMyAyLjktLjkxMiA4LjYyOC0yLjIyMSAxNS4xODUtMi4xMzkgMTIuMDgxLjE0NCAyMi4wOTIgNC44NTIgMjguOTQ5IDEzLjYxNSA0Ljg5NCA2LjI1MiAyLjQ3NCAxOS4zODEuNTk3IDI2LjY1MS0yLjY0MiAxMC4yMjYtNy4yNzEgMjEuMTAyLTEyLjk1NyAzMC41NyAxLjU0NC4wMTEgMy43ODEtLjE3NCA2Ljk2MS0uODMxIDYuMjc0LTEuMjk1IDguMTA5IDIuMDY5IDguNjA3IDMuNTc1IDEuOTk1IDYuMDQyLTYuNjc3IDEwLjYwOC05LjM4MiAxMS44NjQtMy40NjYgMS42MDktOS4xMTcgMi41ODktMTMuNzQ1IDIuMzc3bC0uMjAyLS4wMTMtMS4yMTYtLjEwNy0uMTIgMS4wMTQtLjExNi45OTFjLS4zMTEgMTEuOTk5LTIuMDI1IDE5LjU5OC01LjU1MiAyNC42MTktMy42OTcgNS4yNjQtOC44MzUgNi43MzktMTMuMzYxIDcuNzA5LTEuNTQ0LjMzLTIuOTQ3LjQ3NC00LjIxOS40NzR6bS05LjE5LTQzLjY3MWMyLjgxOSAyLjI1NiAzLjA2NiA2LjUwMSAzLjI4NyAxNC40MzQuMDI4Ljk5LjA1NCAxLjkyNy4wODkgMi44MDIuMTA2IDIuNjUuMzU1IDguODU1IDEuMzI3IDExLjQ3Ny4xMzcuMzcxLjI2Ljc0Ny4zOSAxLjE0NiAxLjA4MyAzLjMxNiAxLjYyNiA0Ljk3OSA2LjMwOSAzLjk3OCAzLjkzMS0uODQzIDUuOTUyLTEuNTk5IDcuNTM0LTMuODUxIDIuMjk5LTMuMjc0IDMuNTg1LTkuODYgMy44MjEtMTkuNTc1bDQuNzgzLjExNi00Ljc1LS41Ny4xNC0xLjE4NmMuNDU1LTMuOTEuNzgzLTYuNzM0IDMuMzk2LTguNjAyIDIuMDk3LTEuNDk4IDQuNDg2LTEuMzUzIDYuMzg5LTEuMDEtMi4wOTEtMS41OC0yLjY2OS0zLjQzMy0yLjgyMy00LjE5M2wtLjM5OS0xLjk2NSAxLjEyMS0xLjY2M2M2LjQ1Ny05LjU4IDExLjc4MS0yMS4zNTQgMTQuNjA5LTMyLjMwNCAyLjkwNi0xMS4yNTEgMi4wMi0xNy4yMjYgMS4xMzQtMTguMzU2LTExLjcyOS0xNC45ODctMzIuMDY4LTguNzk5LTM0LjE5Mi04LjA5N2wtLjM1OS4xOTQtMS44LjMzNS0uOTIyLS4xOTFjLTIuNTQyLS41MjgtNS4zNjYtLjgyLTguMzkzLS44NjktNC43NTYtLjA4LTguNTkzIDEuMDQ0LTExLjczOSAzLjQzMWwtMi4xODMgMS42NTUtMi41MzMtMS4wNDNjLTUuNDEyLTIuMjEzLTIxLjMwOC02LjY2Mi0yOS42OTYtLjcyMS00LjY1NiAzLjI5OC02Ljc3NyA5Ljc2LTYuMzA1IDE5LjIwNy4xNTYgMy4xMTkgMi4yNzUgMTQuOTI2IDUuNzcxIDI2LjM3NyA0LjgzMSAxNS44MjUgOS4yMjEgMjEuMDgyIDExLjA1NCAyMS42OTMuMzIuMTA4IDEuMTUtLjUzNyAxLjk3Ni0xLjUyOWEyNzAuNzA4IDI3MC43MDggMCAwMTEwLjY5NC0xMi4wN2wyLjc3LTIuOTE1IDMuMzQ5IDIuMjI1YzEuMzUuODk3IDIuODM5IDEuNDA2IDQuMzY4IDEuNTAybDcuOTg3LTYuODEyLTEuMTU3IDExLjgwOGMtLjAyNi4yNjUtLjAzOS42MjYuMDY1IDEuMjk2bC4zNDggMi4yMzgtMS41MSAxLjY4OC0uMTc0LjE5NiA0LjM4OCAyLjAyNSAxLjgzNi0yLjMwMXoiLz48cGF0aCBmaWxsPSIjMzM2NzkxIiBkPSJNMTE1LjczMSA3Ny40NGMtMTMuOTI1IDIuODczLTE0Ljg4Mi0xLjg0Mi0xNC44ODItMS44NDIgMTQuNzAzLTIxLjgxNiAyMC44NDktNDkuNTEgMTUuNTQ1LTU2LjI4N0MxMDEuOTI0LjgyMyA3Ni44NzUgOS41NjYgNzYuNDU3IDkuNzkzbC0uMTM1LjAyNGMtMi43NTEtLjU3MS01LjgzLS45MTEtOS4yOTEtLjk2Ny02LjMwMS0uMTAzLTExLjA4IDEuNjUyLTE0LjcwNyA0LjQwMiAwIDAtNDQuNjg0LTE4LjQwOC00Mi42MDYgMjMuMTUxLjQ0MiA4Ljg0MiAxMi42NzIgNjYuODk5IDI3LjI2IDQ5LjM2MyA1LjMzMi02LjQxMiAxMC40ODMtMTEuODM0IDEwLjQ4My0xMS44MzQgMi41NTkgMS42OTkgNS42MjIgMi41NjcgOC44MzMgMi4yNTVsLjI1LS4yMTJjLS4wNzguNzk2LS4wNDIgMS41NzUuMSAyLjQ5Ny0zLjc1OCA0LjE5OS0yLjY1NCA0LjkzNi0xMC4xNjcgNi40ODItNy42MDIgMS41NjYtMy4xMzYgNC4zNTUtLjIyIDUuMDg0IDMuNTM0Ljg4NCAxMS43MTIgMi4xMzYgMTcuMjM3LTUuNTk4bC0uMjIxLjg4MmMxLjQ3MyAxLjE4IDIuNTA3IDcuNjcyIDIuMzM0IDEzLjU1Ny0uMTc0IDUuODg1LS4yOSA5LjkyNi44NzEgMTMuMDgyIDEuMTYgMy4xNTYgMi4zMTYgMTAuMjU2IDEyLjE5MiA4LjE0IDguMjUyLTEuNzY4IDEyLjUyOC02LjM1MSAxMy4xMjQtMTMuOTk1LjQyMi01LjQzNSAxLjM3Ny00LjYzMSAxLjQzOC05LjQ5bC43NjctMi4zYy44ODQtNy4zNjcuMTQtOS43NDMgNS4yMjUtOC42MzhsMS4yMzUuMTA4YzMuNzQyLjE3IDguNjM5LS42MDIgMTEuNTE0LTEuOTM4IDYuMTktMi44NzEgOS44NjEtNy42NjcgMy43NTgtNi40MDh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTc1Ljk1NyAxMjIuMzA3Yy04LjIzMiAwLTEwLjg0LTYuNTE5LTExLjkwNy05LjE4NS0xLjU2Mi0zLjkwNy0xLjg5OS0xOS4wNjktMS41NTEtMzEuNTAzYTEuNTkgMS41OSAwIDAxMS42NC0xLjU1IDEuNTk0IDEuNTk0IDAgMDExLjU1IDEuNjM5Yy0uNDAxIDE0LjM0MS4xNjggMjcuMzM3IDEuMzI0IDMwLjIyOSAxLjgwNCA0LjUwOSA0LjU0IDguNDUzIDEyLjI3NSA2Ljc5NiA3LjM0My0xLjU3NSAxMC4wOTMtNC4zNTkgMTEuMzE4LTExLjQ2Ljk0LTUuNDQ5IDIuNzk5LTIwLjk1MSAzLjAyOC0yNC4wMWExLjU5MyAxLjU5MyAwIDAxMS43MS0xLjQ3MiAxLjU5NyAxLjU5NyAwIDAxMS40NzIgMS43MWMtLjIzOSAzLjE4NS0yLjA4OSAxOC42NTctMy4wNjUgMjQuMzE1LTEuNDQ2IDguMzg3LTUuMTg1IDEyLjE5MS0xMy43OTQgMTQuMDM3LTEuNDYzLjMxMy0yLjc5Mi40NTMtNCAuNDU0ek0zMS4zMjEgOTAuNDY2YTYuNzEgNi43MSAwIDAxLTIuMTE2LS4zNWMtNS4zNDctMS43ODQtMTAuNDQtMTAuNDkyLTE1LjEzOC0yNS44ODUtMy41NzYtMTEuNzE3LTUuODQyLTIzLjk0Ny02LjA0MS0yNy45MjItLjU4OS0xMS43ODQgMi40NDUtMjAuMTIxIDkuMDItMjQuNzc4IDEzLjAwNy05LjIxNiAzNC44ODgtLjQ0IDM1LjgxMy0uMDYyYTEuNTk2IDEuNTk2IDAgMDEtMS4yMDcgMi45NTVjLS4yMTEtLjA4Ni0yMS4xOTMtOC40OTItMzIuNzY4LS4yODUtNS42MjIgMy45ODYtOC4yMDMgMTEuMzkyLTcuNjcyIDIyLjAxMS4xNjcgMy4zNDkgMi4yODQgMTUuMjg1IDUuOTA2IDI3LjE0OSA0LjE5NCAxMy43NDIgOC45NjcgMjIuNDEzIDEzLjA5NiAyMy43OS42NDguMjE2IDIuNjIuODczIDUuNDM5LTIuNTE3QTI0NS4yNzIgMjQ1LjI3MiAwIDAxNDUuODggNzMuMDQ2YTEuNTk2IDEuNTk2IDAgMDEyLjMwNCAyLjIwOGMtLjA0OC4wNS00Ljg0NyA1LjA2Ny0xMC4wNzcgMTEuMzU5LTIuNDc3IDIuOTc5LTQuODUxIDMuODUzLTYuNzg2IDMuODUzem02OS40MjktMTMuNDQ1YTEuNTk2IDEuNTk2IDAgMDEtMS4zMjItMi40ODdjMTQuODYzLTIyLjA1NSAyMC4wOC00OC43MDQgMTUuNjEyLTU0LjQxNC01LjYyNC03LjE4Ni0xMy41NjUtMTAuOTM5LTIzLjYwNC0xMS4xNTYtNy40MzMtLjE2LTEzLjM0MSAxLjczOC0xNC4zMDcgMi4wNjlsLS4yNDMuMDk5Yy0uOTcxLjMwNS0xLjcxNi0uMjI3LTEuOTk3LS44NDlhMS42IDEuNiAwIDAxLjYzMS0yLjAyNWMuMDQ2LS4wMjcuMTkyLS4wODkuNDI5LS4xNzZsLS4wMjEuMDA2LjAyMS0uMDA3YzEuNjQxLS42MDEgNy42MzktMi40IDE1LjA2OC0yLjMxNSAxMS4xMDguMTE4IDIwLjI4NCA0LjQwMSAyNi41MzQgMTIuMzg4IDIuOTU3IDMuNzc5IDIuOTY0IDEyLjQ4NS4wMTkgMjMuODg3LTMuMDAyIDExLjYyNS04LjY1MSAyNC4xMTgtMTUuNDk3IDM0LjI3Ny0uMzA2LjQ1Ny0uODEuNzAzLTEuMzIzLjcwM3ptLjc2IDEwLjIxYy0yLjUzOCAwLTQuODEzLS4zNTgtNi4xNzUtMS4xNzQtMS40LS44MzktMS42NjctMS45NzktMS43MDItMi41ODQtLjM4Mi02LjcxIDMuMzItNy44NzggNS4yMDgtOC40MTEtLjI2My0uMzk4LS42MzctLjg2Ni0xLjAyNC0xLjM0OS0xLjEwMS0xLjM3Ni0yLjYwOS0zLjI2LTMuNzcxLTYuMDc4LS4xODItLjQ0LS43NTItMS40NjMtMS40MTItMi42NDgtMy41NzktNi40MTgtMTEuMDI2LTE5Ljc3My02LjI0Mi0yNi42MTIgMi4yMTQtMy4xNjUgNi42MjMtNC40MTEgMTMuMTE5LTMuNzE2Qzk3LjYgMjguODM3IDg4LjUgMTAuNjI1IDY2LjkwNyAxMC4yNzFjLTYuNDk0LS4xMDgtMTEuODIgMS44ODktMTUuODIyIDUuOTMtOC45NiA5LjA0OS04LjYzNiAyNS40MjItOC42MzEgMjUuNTg2YTEuNTk1IDEuNTk1IDAgMTEtMy4xOS4wODRjLS4wMi0uNzI3LS4zNTQtMTcuOTA5IDkuNTU0LTI3LjkxNkM1My40NTUgOS4yNzIgNTkuNTU5IDYuOTYgNjYuOTYgNy4wODFjMTMuODE0LjIyNyAyMi43MDYgNy4yNSAyNy43MzIgMTMuMTAxIDUuNDc5IDYuMzc3IDguMTY1IDEzLjQxMSA4LjM4NiAxNS43NTkuMTY1IDEuNzQ2LTEuMDg4IDIuMDk1LTEuMzQxIDIuMTQ3bC0uNTc2LjAxM2MtNi4zNzUtMS4wMjEtMTAuNDY1LS4zMTItMTIuMTU2IDIuMTA0LTMuNjM5IDUuMjAxIDMuNDA2IDE3LjgzNCA2LjQxNCAyMy4yMjkuNzY4IDEuMzc2IDEuMzIyIDIuMzcxIDEuNTc2IDIuOTg1Ljk4OCAyLjM5NiAyLjI3NyA0LjAwNiAzLjMxMiA1LjMuOTExIDEuMTM4IDEuNyAyLjEyNSAxLjk4MiAzLjI4My4xMzEuMjMgMS45OSAyLjk4IDEzLjAyMS43MDMgMi43NjUtLjU3IDQuNDIzLS4wODMgNC45MyAxLjQ1Ljk5NyAzLjAxNS00LjU5NyA2LjUzMi03LjY5NCA3Ljk3LTIuNzc1IDEuMjktNy4yMDQgMi4xMDYtMTEuMDM2IDIuMTA2em0tNC42OTYtNC4wMjFjLjM1LjM1MyAyLjEwMS45NjIgNS43MjcuODA2IDMuMjI0LS4xMzggNi42MjQtLjgzOSA4LjY2NC0xLjc4NiAyLjYwOS0xLjIxMiA0LjM1MS0yLjU2NyA1LjI1My0zLjQ5MmwtLjUuMDkyYy03LjA1MyAxLjQ1Ni0xMi4wNDIgMS4yNjItMTQuODI4LS41NzdhNi4xNjIgNi4xNjIgMCAwMS0uNTQtLjQwMWMtLjMwMi4xMTktLjU4MS4xOTctLjc4LjI1My0xLjU4LjQ0My0zLjIxNC45MDItMi45OTYgNS4xMDV6bS00NS41NjIgOC45MTVjLTEuNzUyIDAtMy41OTYtLjIzOS01LjQ3OS0uNzEtMS45NTEtLjQ4OC01LjI0LTEuOTU3LTUuMTktNC4zNy4wNTctMi43MDcgMy45OTQtMy41MTkgNS40NzYtMy44MjQgNS4zNTQtMS4xMDMgNS43MDMtMS41NDUgNy4zNzYtMy42Ny40ODgtLjYxOSAxLjA5NS0xLjM5IDEuOTIzLTIuMzE0IDEuMjI5LTEuMzc2IDIuNTcyLTIuMDczIDMuOTkyLTIuMDczLjk4OSAwIDEuOC4zMzUgMi4zMzYuNTU4IDEuNzA4LjcwOCAzLjEzMyAyLjQyIDMuNzE5IDQuNDY3LjUyOSAxLjg0Ny4yNzYgMy42MjUtLjcxIDUuMDA2LTMuMjM3IDQuNTMzLTcuODg2IDYuOTMtMTMuNDQzIDYuOTN6bS03LjIyMi00Ljk0M2MuNDgxLjM3MiAxLjQ0NS44NjkgMi41MTggMS4xMzcgMS42MzEuNDA4IDMuMjEzLjYxNSA0LjcwNS42MTUgNC41NDYgMCA4LjE5Ni0xLjg4MiAxMC44NDctNS41OTQuNTUzLS43NzQuMzg3LTEuNzU3LjIzOS0yLjI3NC0uMzEtMS4wODMtMS4wOC0yLjA2OC0xLjg3My0yLjM5Ny0uNDMtLjE3OC0uNzg3LS4zMTQtMS4xMTUtLjMxNC0uMTc2IDAtLjcxMiAwLTEuNjE0IDEuMDA5YTQxLjE0NiA0MS4xNDYgMCAwMC0xLjc5NCAyLjE2MmMtMi4wODQgMi42NDYtMy4wMzkgMy41NDQtOS4yMzkgNC44MjEtMS41MTMuMzEtMi4yODkuNjI2LTIuNjc0LjgzNXptMTIuMjY5LTcuMzZhMS41OTYgMS41OTYgMCAwMS0xLjU3NS0xLjM1NCA4LjIxOCA4LjIxOCAwIDAxLS4wOC0uNzk5Yy00LjA2NC0uMDc2LTcuOTg1LTEuODItMTAuOTYyLTQuOTI2LTMuNzY0LTMuOTI3LTUuNDc3LTkuMzY4LTQuNjk5LTE0LjkyNy44NDUtNi4wMzcuNTI5LTExLjM2Ni4zNTktMTQuMjI5LS4wNDctLjc5Ni0uMDgxLTEuMzcxLS4wNzktMS43NjkuMDAzLS41MDUuMDEzLTEuODQ0IDQuNDg5LTQuMTEzIDEuNTkyLS44MDcgNC43ODQtMi4yMTUgOC4yNzEtMi41NzYgNS43NzctLjU5NyA5LjU4NSAxLjk3NiAxMC43MjUgNy4yNDYgMy4wNzcgMTQuMjI4LjI0NCAyMC41MjEtMS44MjUgMjUuMTE3LS4zODUuODU2LS43NDkgMS42NjQtMS4wNCAyLjQ0N2wtLjI1Ny42OWMtMS4wOTMgMi45MzEtMi4wMzggNS40NjMtMS43NDggNy4zNTRhMS41OTUgMS41OTUgMCAwMS0xLjMzNSAxLjgxOWwtLjI0NC4wMnpNNDIuNDY0IDQyLjI2bC4wNjIgMS4xMzljLjE3NiAyLjk3NC41MDQgOC41MDgtLjM4NCAxNC44Ni0uNjQxIDQuNTg1Ljc1OSA5LjA2IDMuODQzIDEyLjI3NiAyLjQzNyAyLjU0MiA1LjY0NCAzLjk0NSA4Ljk0IDMuOTQ1aC4wNjhjLjM2OS0xLjU1NS45ODItMy4xOTcgMS42NDItNC45NjZsLjI1NS0uNjg2Yy4zMjktLjg4NC43MTQtMS43NCAxLjEyMi0yLjY0NiAxLjk5MS00LjQyNCA0LjQ3LTkuOTMxIDEuNjE1LTIzLjEzMi0uNTY1LTIuNjE1LTEuOTM2LTQuMTI4LTQuMTg5LTQuNjI3LTQuNjI4LTEuMDIyLTExLjUyNSAyLjQ1OS0xMi45NzQgMy44Mzd6bTkuNjMtLjY3N2MtLjA4LjU2NCAxLjAzMyAyLjA3IDIuNDg1IDIuMjcxIDEuNDQ5LjIwMyAyLjY4OS0uOTc1IDIuNzY4LTEuNTM5LjA3OS0uNTY0LTEuMDMzLTEuMTg2LTIuNDg1LTEuMzg4LTEuNDUxLS4yMDItMi42OTEuMDkyLTIuNzY4LjY1NnptMi44MTggMi44MjZsLS40MDctLjAyOGMtLjktLjEyNS0xLjgxLS42OTItMi40MzMtMS41MTgtLjIxOS0uMjktLjU3Ni0uODUyLS41MDUtMS4zNTQuMTAxLS43MzYuOTk5LTEuMTc3IDIuNC0xLjE3Ny4zMTMgMCAuNjM5LjAyMy45NjcuMDY5Ljc2Ni4xMDYgMS40NzcuMzI3IDIuMDAyLjYyLjkxLjUwOC45NzcgMS4wNzUuOTM2IDEuMzY4LS4xMTIuODEzLTEuNDA1IDIuMDItMi45NiAyLjAyem0tMi4yODktMi43MzJjLjA0NS4zNDguOTA3IDEuNDk2IDIuMDI5IDEuNjUxbC4yNjEuMDE4YzEuMDM2IDAgMS44MS0uODE1IDEuOTAxLTEuMDgyLS4wOTYtLjE4Mi0uNzYyLS42MzQtMi4wMjUtLjgxYTUuODIzIDUuODIzIDAgMDAtLjgyMS0uMDU5Yy0uODEyIDAtMS4yNDMuMTgzLTEuMzQ1LjI4MnptNDMuNjA1LTEuMjQ1Yy4wNzkuNTY0LTEuMDMzIDIuMDctMi40ODQgMi4yNzItMS40NS4yMDItMi42OTEtLjk3NS0yLjc3MS0xLjUzOS0uMDc2LS41NjQgMS4wMzYtMS4xODcgMi40ODYtMS4zODggMS40NS0uMjAzIDIuNjg5LjA5MiAyLjc2OS42NTV6bS0yLjgxOSAyLjU2Yy0xLjM5NiAwLTIuNjAxLTEuMDg2LTIuNy0xLjc5MS0uMTE1LS44NDYgMS4yNzgtMS40ODkgMi43MTItMS42ODguMzE2LS4wNDQuNjI5LS4wNjYuOTMtLjA2NiAxLjIzOCAwIDIuMDU4LjM2MyAyLjE0Ljk0OS4wNTMuMzc5LS4yMzguOTY0LS43MzkgMS40OTItLjMzMS4zNDctMS4wMjYuOTQ4LTEuOTczIDEuMDc5bC0uMzcuMDI1em0uOTQzLTMuMDEzYy0uMjc2IDAtLjU2NC4wMjEtLjg1Ni4wNjEtMS40NDEuMjAxLTIuMzAxLjc3OS0yLjI1OSAxLjA4OS4wNDguMzQxLjk2OCAxLjMzMiAyLjE3MyAxLjMzMmwuMjk3LS4wMjFjLjc4Ny0uMTA5IDEuMzc4LS42MjMgMS42Ni0uOTE5LjQ0My0uNDY1LjYxOS0uOTAzLjU5OC0xLjA1Mi0uMDI4LS4xOTgtLjU2LS40OS0xLjYxMy0uNDl6bTMuOTY1IDMyLjg0M2ExLjU5NCAxLjU5NCAwIDAxLTEuMzI0LTIuNDgzYzMuMzk4LTUuMDc1IDIuNzc2LTEwLjI1IDIuMTc1LTE1LjI1NS0uMjU3LTIuMTMyLS41MjEtNC4zMzctLjQ1My02LjQ1My4wNy0yLjE3Ny4zNDctMy45NzMuNjE0LTUuNzEuMzE3LTIuMDU4LjYxNy00LjAwMi40OTMtNi4zMWExLjU5NSAxLjU5NSAwIDExMy4xODYtLjE3MmMuMTQyIDIuNjM4LS4xOTcgNC44MzgtLjUyNSA2Ljk2Ny0uMjUzIDEuNjQzLS41MTUgMy4zNDItLjU3OCA1LjMyNy0uMDYxIDEuODc0LjE3OCAzLjg2NC40MzEgNS45Ny42NCA1LjMyMiAxLjM2NSAxMS4zNTQtMi42OTEgMTcuNDExYTEuNTk2IDEuNTk2IDAgMDEtMS4zMjguNzA4eiIvPjwvc3ZnPg=="],
          title: "PostgreSQL",
          desc: "ACID transactional integrity for structured entities"
        },
        {
          step: "03 • DOCUMENTS (NOSQL)",
          idleStatus: "● BSON OK",
          activeStatus: "⚡ INSERTING DOCUMENT",
          icons: ["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzQzOTkzNCIgZD0iTTg4LjAzOCA0Mi44MTJjMS42MDUgNC42NDMgMi43NjEgOS4zODMgMy4xNDEgMTQuMjk2LjQ3MiA2LjA5NS4yNTYgMTIuMTQ3LTEuMDI5IDE4LjE0Mi0uMDM1LjE2NS0uMTA5LjMyLS4xNjQuNDgtLjQwMy4wMDEtLjgxNC0uMDQ5LTEuMjA4LjAxMi0zLjMyOS41MjMtNi42NTUgMS4wNjUtOS45ODEgMS42MDQtMy40MzguNTU3LTYuODgxIDEuMDkyLTEwLjMxMyAxLjY4Ny0xLjIxNi4yMS0yLjcyMS0uMDQxLTMuMjEyIDEuNjQxLS4wMTQuMDQ2LS4xNTQuMDU0LS4yMzUuMDhsLjE2Ni0xMC4wNTEtLjE2OS0yNC4yNTIgMS42MDItLjI3NWMyLjYyLS40MjkgNS4yNC0uODY0IDcuODYyLTEuMjgxIDMuMTI5LS40OTcgNi4yNjEtLjk4IDkuMzkyLTEuNDY1IDEuMzgxLS4yMTUgMi43NjQtLjQxMiA0LjE0OC0uNjE4eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNDVBNTM4IiBkPSJNNjEuNzI5IDExMC4wNTRjLTEuNjktMS40NTMtMy40MzktMi44NDItNS4wNTktNC4zNy04LjcxNy04LjIyMi0xNS4wOTMtMTcuODk5LTE4LjIzMy0yOS41NjYtLjg2NS0zLjIxMS0xLjQ0Mi02LjQ3NC0xLjYyNy05Ljc5Mi0uMTMtMi4zMjItLjMxOC00LjY2NS0uMTU0LTYuOTc1LjQzNy02LjE0NCAxLjMyNS0xMi4yMjkgMy4xMjctMTguMTQ3bC4wOTktLjEzOGMuMTc1LjIzMy40MjcuNDM5LjUxNi43MDIgMS43NTkgNS4xOCAzLjUwNSAxMC4zNjQgNS4yNDIgMTUuNTUxIDUuNDU4IDE2LjMgMTAuOTA5IDMyLjYwNCAxNi4zNzYgNDguOS4xMDcuMzE4LjM4NC41NzkuNTgzLjg2NmwtLjg3IDIuOTY5eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNDZBMDM3IiBkPSJNODguMDM4IDQyLjgxMmMtMS4zODQuMjA2LTIuNzY4LjQwMy00LjE0OS42MTYtMy4xMzEuNDg1LTYuMjYzLjk2OC05LjM5MiAxLjQ2NS0yLjYyMi40MTctNS4yNDIuODUyLTcuODYyIDEuMjgxbC0xLjYwMi4yNzUtLjAxMi0xLjA0NWMtLjA1My0uODU5LS4xNDQtMS43MTctLjE1NC0yLjU3Ni0uMDY5LTUuNDc4LS4xMTItMTAuOTU2LS4xOC0xNi40MzQtLjA0Mi0zLjQyOS0uMTA1LTYuODU3LS4xNzUtMTAuMjg1LS4wNDMtMi4xMy0uMDg5LTQuMjYxLS4xODUtNi4zODgtLjA1Mi0xLjE0My0uMjM2LTIuMjgtLjMxMS0zLjQyMy0uMDQyLS42NTcuMDE2LTEuMzE5LjAyOS0xLjk3OS44MTcgMS41ODMgMS42MTYgMy4xNzggMi40NTYgNC43NDkgMS4zMjcgMi40ODQgMy40NDEgNC4zMTQgNS4zNDQgNi4zMTEgNy41MjMgNy44OTIgMTIuODY0IDE3LjA2OCAxNi4xOTMgMjcuNDMzeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNDA5NDMzIiBkPSJNNjUuMDM2IDgwLjc1M2MuMDgxLS4wMjYuMjIyLS4wMzQuMjM1LS4wOC40OTEtMS42ODIgMS45OTYtMS40MzEgMy4yMTItMS42NDEgMy40MzItLjU5NCA2Ljg3NS0xLjEzIDEwLjMxMy0xLjY4NyAzLjMyNi0uNTM5IDYuNjUyLTEuMDgxIDkuOTgxLTEuNjA0LjM5NC0uMDYyLjgwNS0uMDExIDEuMjA4LS4wMTItLjYyMiAyLjIyLTEuMTEyIDQuNDg4LTEuOTAxIDYuNjQ3LS44OTYgMi40NDktMS45OCA0LjgzOS0zLjEzMSA3LjE4MmE0OS4xNDIgNDkuMTQyIDAgMDEtNi4zNTMgOS43NjNjLTEuOTE5IDIuMzA4LTQuMDU4IDQuNDQxLTYuMjAyIDYuNTQ4LTEuMTg1IDEuMTY1LTIuNTgyIDIuMTE0LTMuODgyIDMuMTYxbC0uMzM3LS4yMy0xLjIxNC0xLjAzOC0xLjI1Ni0yLjc1M2E0MS40MDIgNDEuNDAyIDAgMDEtMS4zOTQtOS44MzhsLjAyMy0uNTYxLjE3MS0yLjQyNmMuMDU3LS44MjguMTMzLTEuNjU1LjE2OC0yLjQ4NS4xMjktMi45ODIuMjQxLTUuOTY0LjM1OS04Ljk0NnoiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzRGQUE0MSIgZD0iTTY1LjAzNiA4MC43NTNjLS4xMTggMi45ODItLjIzIDUuOTY0LS4zNTcgOC45NDctLjAzNS44My0uMTExIDEuNjU3LS4xNjggMi40ODVsLS43NjUuMjg5Yy0xLjY5OS01LjAwMi0zLjM5OS05Ljk1MS01LjA2Mi0xNC45MTMtMi43NS04LjIwOS01LjQ2Ny0xNi40MzEtOC4yMTMtMjQuNjQyYTQ0OTguODg3IDQ0OTguODg3IDAgMDAtNi43LTE5Ljg2N2MtLjEwNS0uMzEtLjQwNy0uNTUyLS42MTctLjgyNmw0Ljg5Ni05LjAwMmMuMTY4LjI5Mi4zOS41NjUuNDk2Ljg3OWE2MTY3LjQ3NiA2MTY3LjQ3NiAwIDAxNi43NjggMjAuMTE4YzIuOTE2IDguNzMgNS44MTQgMTcuNDY3IDguNzI4IDI2LjE5OC4xMTYuMzQ5LjMwOC42NzEuNDkxIDEuMDYybC42Ny0uNzgtLjE2NyAxMC4wNTJ6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiM0QUE3M0MiIGQ9Ik00My4xNTUgMzIuMjI3Yy4yMS4yNzQuNTExLjUxNi42MTcuODI2YTQ0OTguODg3IDQ0OTguODg3IDAgMDE2LjcgMTkuODY3YzIuNzQ2IDguMjExIDUuNDYzIDE2LjQzMyA4LjIxMyAyNC42NDIgMS42NjIgNC45NjEgMy4zNjIgOS45MTEgNS4wNjIgMTQuOTEzbC43NjUtLjI4OS0uMTcxIDIuNDI2LS4xNTUuNTU5Yy0uMjY2IDIuNjU2LS40OSA1LjMxOC0uODE0IDcuOTY4LS4xNjMgMS4zMjgtLjUwOSAyLjYzMi0uNzcyIDMuOTQ3LS4xOTgtLjI4Ny0uNDc2LS41NDgtLjU4My0uODY2LTUuNDY3LTE2LjI5Ny0xMC45MTgtMzIuNi0xNi4zNzYtNDguOWEzODg4Ljk3MiAzODg4Ljk3MiAwIDAwLTUuMjQyLTE1LjU1MWMtLjA4OS0uMjYzLS4zNC0uNDY5LS41MTYtLjcwMmwzLjI3Mi04Ljg0eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNTdBRTQ3IiBkPSJNNjUuMjAyIDcwLjcwMmwtLjY3Ljc4Yy0uMTgzLS4zOTEtLjM3NS0uNzE0LS40OTEtMS4wNjItMi45MTMtOC43MzEtNS44MTItMTcuNDY4LTguNzI4LTI2LjE5OGE2MTY3LjQ3NiA2MTY3LjQ3NiAwIDAwLTYuNzY4LTIwLjExOGMtLjEwNS0uMzE0LS4zMjctLjU4OC0uNDk2LS44NzlsNi4wNTUtNy45NjVjLjE5MS4yNTUuNDYzLjQ4Mi41NjIuNzY5IDEuNjgxIDQuOTIxIDMuMzQ3IDkuODQ4IDUuMDAzIDE0Ljc3OCAxLjU0NyA0LjYwNCAzLjA3MSA5LjIxNSA0LjYzNiAxMy44MTMuMTA1LjMwOC40Ny41MjYuNzE0Ljc4NmwuMDEyIDEuMDQ1Yy4wNTggOC4wODIuMTE1IDE2LjE2Ny4xNzEgMjQuMjUxeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjNjBCMjRGIiBkPSJNNjUuMDIxIDQ1LjQwNGMtLjI0NC0uMjYtLjYwOS0uNDc4LS43MTQtLjc4Ni0xLjU2NS00LjU5OC0zLjA4OS05LjIwOS00LjYzNi0xMy44MTMtMS42NTYtNC45My0zLjMyMi05Ljg1Ni01LjAwMy0xNC43NzgtLjA5OS0uMjg3LS4zNzEtLjUxNC0uNTYyLS43NjkgMS45NjktMS45MjggMy44NzctMy45MjUgNS45MjUtNS43NjQgMS44MjEtMS42MzQgMy4yODUtMy4zODYgMy4zNTItNS45NjguMDAzLS4xMDcuMDU5LS4yMTQuMTQ1LS41MTRsLjUxOSAxLjMwNmMtLjAxMy42NjEtLjA3MiAxLjMyMi0uMDI5IDEuOTc5LjA3NSAxLjE0My4yNTkgMi4yOC4zMTEgMy40MjMuMDk2IDIuMTI3LjE0MiA0LjI1OC4xODUgNi4zODguMDY5IDMuNDI4LjEzMiA2Ljg1Ni4xNzUgMTAuMjg1LjA2NyA1LjQ3OC4xMTEgMTAuOTU2LjE4IDE2LjQzNC4wMDguODYxLjA5OCAxLjcxOC4xNTIgMi41Nzd6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNBOUFBODgiIGQ9Ik02Mi41OTggMTA3LjA4NWMuMjYzLTEuMzE1LjYwOS0yLjYyLjc3Mi0zLjk0Ny4zMjUtMi42NDkuNTQ4LTUuMzEyLjgxNC03Ljk2OGwuMDY2LS4wMS4wNjYuMDExYTQxLjQwMiA0MS40MDIgMCAwMDEuMzk0IDkuODM4Yy0uMTc2LjIzMi0uNDI1LjQzOS0uNTE4LjcwMS0uNzI3IDIuMDUtMS40MTIgNC4xMTYtMi4xNDMgNi4xNjYtLjEuMjgtLjM3OC40OTgtLjU3NC43NDRsLS43NDctMi41NjYuODctMi45Njl6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNCNkI1OTgiIGQ9Ik02Mi40NzYgMTEyLjYyMWMuMTk2LS4yNDYuNDc1LS40NjQuNTc0LS43NDQuNzMxLTIuMDUgMS40MTctNC4xMTUgMi4xNDMtNi4xNjYuMDkzLS4yNjIuMzQxLS40NjkuNTE4LS43MDFsMS4yNTUgMi43NTRjLS4yNDguMzUyLS41OS42NjktLjcyOCAxLjA2MWwtMi40MDQgNy4wNTljLS4wOTkuMjgzLS40MzcuNDgzLS42NjMuNzIybC0uNjk1LTMuOTg1eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjQzJDMUE3IiBkPSJNNjMuMTcxIDExNi42MDVjLjIyNy0uMjM4LjU2NC0uNDM5LjY2My0uNzIybDIuNDA0LTcuMDU5Yy4xMzctLjM5MS40OC0uNzA5LjcyOC0xLjA2MWwxLjIxNSAxLjAzN2MtLjU4Ny41OC0uOTEzIDEuMjUtLjcxNyAyLjA5N2wtLjM2OSAxLjIwOGMtLjE2OC4yMDctLjQxMS4zODctLjQ5NC42MjQtLjgzOSAyLjQwMy0xLjY0IDQuODE5LTIuNDg1IDcuMjIyLS4xMDcuMzA1LS40MDQuNTQ0LS42MTQuODEyLS4xMDktMS4zODctLjIyLTIuNzcxLS4zMzEtNC4xNTh6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNDRUNEQjciIGQ9Ik02My41MDMgMTIwLjc2M2MuMjA5LS4yNjkuNTA2LS41MDguNjE0LS44MTIuODQ1LTIuNDAyIDEuNjQ2LTQuODE4IDIuNDg1LTcuMjIyLjA4My0uMjM2LjMyNS0uNDE3LjQ5NC0uNjI0bC0uNTA5IDUuNTQ1Yy0uMTM2LjE1Ny0uMzMzLjI5NC0uMzk4LjQ3Ny0uNTc1IDEuNjE0LTEuMTE3IDMuMjQtMS42OTQgNC44NTQtLjExOS4zMzMtLjM0Ny42MjctLjUyNS45MzgtLjE1OC0uMjA3LS40NDEtLjQwNy0uNDU0LS42MjMtLjA1MS0uODQxLS4wMTYtMS42ODgtLjAxMy0yLjUzM3oiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iI0RCREFDNyIgZD0iTTYzLjk2OSAxMjMuOTE5Yy4xNzgtLjMxMi40MDYtLjYwNi41MjUtLjkzOC41NzgtMS42MTMgMS4xMTktMy4yMzkgMS42OTQtNC44NTQuMDY1LS4xODMuMjYzLS4zMTkuMzk4LS40NzdsLjAxMiAzLjY0LTEuMjE4IDMuMTI0LTEuNDExLS40OTV6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNFQkU5REMiIGQ9Ik02NS4zOCAxMjQuNDE1bDEuMjE4LTMuMTI0LjI1MSAzLjY5Ni0xLjQ2OS0uNTcyeiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjQ0VDREI3IiBkPSJNNjcuNDY0IDExMC44OThjLS4xOTYtLjg0Ny4xMjktMS41MTguNzE3LTIuMDk3bC4zMzcuMjMtMS4wNTQgMS44Njd6Ii8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiM0RkFBNDEiIGQ9Ik02NC4zMTYgOTUuMTcybC0uMDY2LS4wMTEtLjA2Ni4wMS4xNTUtLjU1OS0uMDIzLjU2eiIvPjwvc3ZnPg=="],
          title: "MongoDB",
          desc: "Flexible document schema for dynamic onboarding steps"
        }
      ]
    },
    runtime: "Polyglot Engine",
    stack: "Python, PostgreSQL (SQL), MongoDB (NoSQL)"
  }
};

const pipeTabs = document.querySelectorAll(".pipe-tab");
const pipeTabsContainer = document.querySelector(".pipeline-tabs");
const pipeBody = document.getElementById("pipeline-body");
const pipeFilename = document.getElementById("inspector-filename");
const pipeCard = document.getElementById("pipeline-card");
const pipeAutoplayBar = document.getElementById("pipeline-autoplay-bar");
const telemetryRateEl = document.getElementById("telemetry-rate");

let activePipeIndex = 0;
let activeStepIndex = 0;
let isPipeHovered = false;
let pipeElapsed = 0;
const PIPE_DURATION = 5400;
let lastFrameTime = performance.now();

function highlightActiveStep(stepIdx) {
  const key = PIPELINE_KEYS[activePipeIndex];
  const data = PIPELINES[key];
  const steps = data ? data.steps[currentLang] : null;
  if (!steps || !pipeBody) return;

  const nodes = pipeBody.querySelectorAll(".pipe-node");
  nodes.forEach((node, idx) => {
    const isNow = idx === stepIdx;
    node.classList.toggle("is-executing", isNow);
    const statusEl = node.querySelector(".node-status");
    if (statusEl && steps[idx]) {
      statusEl.textContent = isNow ? steps[idx].activeStatus : steps[idx].idleStatus;
    }
  });
}

function activatePipeline(index) {
  activePipeIndex = index;
  activeStepIndex = 0;
  const key = PIPELINE_KEYS[index];
  const data = PIPELINES[key];
  if (!data || !pipeBody) return;
  const steps = data.steps[currentLang];

  pipeTabs.forEach((t, idx) => {
    const active = idx === index;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });

  if (pipeTabsContainer) {
    pipeTabsContainer.style.setProperty("--tab-idx", index);
  }

  pipeFilename.textContent = data.filename;
  updateLiveTelemetryBadge();

  const nodesHtml = steps
    .map((item, idx) => {
      const iconsHtml = item.icons.map((src) => `<img src="${src}" alt="" />`).join("");
      const dualClass = item.icons.length > 1 ? "dual-icons" : "";
      const executingClass = idx === 0 ? "is-executing" : "";
      const initialStatus = idx === 0 ? item.activeStatus : item.idleStatus;
      const connector =
        idx < steps.length - 1
          ? `<div class="pipe-connector" aria-hidden="true">
               <span class="pulse-line"><span class="data-packet ${idx === 1 ? "packet-delay" : ""}"></span></span>
             </div>`
          : "";

      return `
        <div class="pipe-node node-enter ${executingClass}" data-step-idx="${idx}" style="--node-delay: ${idx * 85}ms">
          <div class="pipe-node-row">
            <div class="pipe-node-icons ${dualClass}">${iconsHtml}</div>
            <div class="pipe-node-text">
              <div class="node-header">
                <span class="node-step">${item.step}</span>
                <span class="node-status">${initialStatus}</span>
              </div>
              <strong>${item.title}</strong>
              <small>${item.desc}</small>
            </div>
          </div>
        </div>
        ${connector}
      `;
    })
    .join("");

  pipeBody.innerHTML = `
    <div class="pipe-flow">${nodesHtml}</div>
    <div class="pipe-code node-enter" style="--node-delay: 230ms">
      <div class="pipe-code-left">
        <img src="${data.runtimeIcon}" alt="" class="code-mini-icon" />
        <code><span class="c-key">runtime:</span> ${data.runtime} • <span class="c-key">stack:</span> ${data.stack}</code>
      </div>
      <span class="pipe-telemetry-tag">p95: ${data.latency}</span>
    </div>
  `;
}

function updateLiveTelemetryBadge() {
  if (!telemetryRateEl) return;
  const data = PIPELINES[PIPELINE_KEYS[activePipeIndex]];
  const jitter = Math.floor((Math.random() - 0.5) * 64);
  const val = (data.baseRate + jitter).toLocaleString("pt-BR");
  telemetryRateEl.textContent = `${val} ${data.unit}`;
}

setInterval(() => {
  if (!document.hidden) updateLiveTelemetryBadge();
}, 900);

pipeTabs.forEach((tab, idx) => {
  tab.addEventListener("click", () => {
    pipeElapsed = 0;
    activatePipeline(idx);
  });
});

if (pipeCard) {
  pipeCard.addEventListener("mouseenter", () => (isPipeHovered = true));
  pipeCard.addEventListener("mouseleave", () => (isPipeHovered = false));
}

activatePipeline(0);

function tickPipelineAutoplay(now) {
  const dt = now - lastFrameTime;
  lastFrameTime = now;

  if (!document.hidden && !isPipeHovered) {
    pipeElapsed += dt;
    if (pipeElapsed >= PIPE_DURATION) {
      pipeElapsed = 0;
      activatePipeline((activePipeIndex + 1) % PIPELINE_KEYS.length);
    } else {
      const nextStep = Math.min(Math.floor((pipeElapsed / PIPE_DURATION) * 3), 2);
      if (nextStep !== activeStepIndex) {
        activeStepIndex = nextStep;
        highlightActiveStep(activeStepIndex);
      }
    }
    if (pipeAutoplayBar) {
      pipeAutoplayBar.style.transform = `scaleX(${Math.min(pipeElapsed / PIPE_DURATION, 1)})`;
    }
  }
  requestAnimationFrame(tickPipelineAutoplay);
}
requestAnimationFrame(tickPipelineAutoplay);

/* =========================================================
   2. DUAL COUNTER-SCROLLING REACTIVE CAROUSEL (MARQUEE)
   ========================================================= */
const marqueeDual = document.getElementById("marquee-dual");
const marqueeTracks = document.querySelectorAll(".marquee-track");
let isMarqueeHovered = false;
let scrollBoost = 0;
let prevScrollY = window.scrollY;

if (marqueeDual) {
  marqueeDual.addEventListener("mouseenter", () => (isMarqueeHovered = true));
  marqueeDual.addEventListener("mouseleave", () => (isMarqueeHovered = false));
}

window.addEventListener(
  "scroll",
  () => {
    const delta = Math.abs(window.scrollY - prevScrollY);
    prevScrollY = window.scrollY;
    scrollBoost = Math.min(scrollBoost + delta * 0.04, 3.2);
  },
  { passive: true }
);

const trackOffsets = Array.from(marqueeTracks).map(() => 0);

function animateDualMarquee() {
  if (!document.hidden) {
    scrollBoost *= 0.92;
    const speedFactor = isMarqueeHovered ? 0.12 : 1 + scrollBoost;

    marqueeTracks.forEach((track, idx) => {
      const baseSpeed = parseFloat(track.dataset.baseSpeed || "0.5");
      const firstGroup = track.querySelector(".marquee-group");
      if (!firstGroup) return;
      const halfWidth = firstGroup.offsetWidth;
      if (halfWidth <= 0) return;

      trackOffsets[idx] -= baseSpeed * speedFactor;

      if (baseSpeed > 0 && trackOffsets[idx] <= -halfWidth) {
        trackOffsets[idx] += halfWidth;
      } else if (baseSpeed < 0) {
        if (trackOffsets[idx] > 0) {
          trackOffsets[idx] -= halfWidth;
        }
      }

      track.style.transform = `translate3d(${trackOffsets[idx].toFixed(2)}px, 0, 0)`;
    });
  }
  requestAnimationFrame(animateDualMarquee);
}
requestAnimationFrame(animateDualMarquee);

/* =========================================================
   3. SMOOTH ROLE TYPEWRITER / MORPHER IN HERO
   ========================================================= */
const typedEl = document.getElementById("typed-role");
let roleIdx = 0;
let charIdx = ROLES_BY_LANG.pt[0].length;
let deleting = false;

if (typedEl) {
  function stepTypewriter() {
    const roles = ROLES_BY_LANG[currentLang];
    const currentWord = roles[roleIdx % roles.length];
    if (!deleting) {
      charIdx++;
      typedEl.textContent = currentWord.slice(0, charIdx);
      if (charIdx >= currentWord.length) {
        deleting = true;
        setTimeout(stepTypewriter, 2300);
        return;
      }
      setTimeout(stepTypewriter, 42);
    } else {
      charIdx--;
      typedEl.textContent = currentWord.slice(0, Math.max(charIdx, 0));
      if (charIdx <= 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(stepTypewriter, 220);
        return;
      }
      setTimeout(stepTypewriter, 22);
    }
  }

  setTimeout(() => {
    deleting = true;
    stepTypewriter();
  }, 2200);
}

/* =========================================================
   4. ANIMATED COUNT-UP STATS + SCROLL REVEAL + SCROLLSPY
   ========================================================= */
const statNums = document.querySelectorAll(".stat-num");
let statsAnimated = false;

function animateCountUp() {
  if (statsAnimated) return;
  statsAnimated = true;
  statNums.forEach((el) => {
    const target = parseInt(el.dataset.target || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.querySelector("#stats-row")) {
            animateCountUp();
          }
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
  animateCountUp();
}

const progressBar = document.getElementById("scroll-progress");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-links a[data-nav]");
const trackedSections = ["sobre", "playground", "projetos", "stack", "formacao", "contato"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateScrollTelemetry() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

  if (progressBar) {
    progressBar.style.setProperty("--scroll-ratio", ratio.toFixed(4));
  }
  if (navbar) {
    navbar.classList.toggle("scrolled", scrollTop > 24);
  }

  let currentId = "";
  if (scrollTop >= 120) {
    const triggerY = scrollTop + window.innerHeight * 0.34;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= triggerY) {
        currentId = sec.id;
      }
    }
    if (ratio >= 0.96 && trackedSections.length) {
      currentId = trackedSections[trackedSections.length - 1].id;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === currentId);
  });
}

window.addEventListener("scroll", updateScrollTelemetry, { passive: true });
updateScrollTelemetry();

/* =========================================================
   5. CURSOR SPOTLIGHT + 3D MICRO-TILT + MAGNETIC HOVER
   ========================================================= */
const spotlightCards = document.querySelectorAll(".spotlight-card");

window.addEventListener(
  "pointermove",
  (e) => {
    spotlightCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (
        e.clientY < rect.top - 120 ||
        e.clientY > rect.bottom + 120 ||
        e.clientX < rect.left - 120 ||
        e.clientX > rect.right + 120
      ) {
        return;
      }
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  },
  { passive: true }
);

if (pipeCard) {
  let targetRx = 0, targetRy = 0, currentRx = 0, currentRy = 0;

  pipeCard.addEventListener("pointermove", (e) => {
    const rect = pipeCard.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetRx = -ny * 6;
    targetRy = nx * 6;
  });

  pipeCard.addEventListener("pointerleave", () => {
    targetRx = 0;
    targetRy = 0;
  });

  function animateTilt() {
    currentRx += (targetRx - currentRx) * 0.12;
    currentRy += (targetRy - currentRy) * 0.12;
    if (Math.abs(currentRx) > 0.01 || Math.abs(currentRy) > 0.01) {
      pipeCard.style.transform = `perspective(1100px) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;
    } else {
      pipeCard.style.transform = "";
    }
    requestAnimationFrame(animateTilt);
  }
  requestAnimationFrame(animateTilt);
}

// Magnetic Hover on Primary CTAs
document.querySelectorAll(".magnetic").forEach((btn) => {
  btn.addEventListener("pointermove", (e) => {
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  });
  btn.addEventListener("pointerleave", () => {
    btn.style.transform = "";
  });
});

/* =========================================================
   6. ARCHITECTURE X-RAY MODAL + VISUAL LIVE PREVIEW
   ========================================================= */
const XRAY_DATA = {
  lakehouse: {
    pt: {
      title: "E-commerce Data Lakehouse & CDC Platform",
      previewLabel: "http://localhost:8000/docs • FastAPI + PostgreSQL 16 (WAL) + MongoDB 7 (rs0)",
      shots: [
        { label: "🏛️ Swagger UI — GET /stats/oltp (200 OK)", src: "assets/demos/lakehouse-fastapi-live.png" }
      ],
      kpis: [
        ["POSTGRESQL 16 (WAL)", "24 pedidos • R$ 74.059"],
        ["MONGODB 7 (RS0)", "240 eventos + 6 caos"],
        ["ARQUITETURA", "CDC • Parquet • dbt"]
      ],
      bars: [48, 64, 72, 85, 80, 92, 96, 100],
      steps: [
        ["01 • FUNDAÇÃO OLTP REAL", "Transações em PostgreSQL 16 (wal_level=logical) + MongoDB 7 Replica Set (rs0) alimentadas por FastAPI assíncrono e simulador de caos."],
        ["02 • STREAMING & LAKEHOUSE", "Arquitetura para captura de mudanças (Debezium + Kafka KRaft) pousando em Parquet no MinIO com Quality Gate."],
        ["03 • ANALYTICS & SCD2", "Modelagem dimensional Medallion planejada com DuckDB + dbt (SCD Tipo 2) e orquestração Apache Airflow."]
      ],
      cmd: "git clone https://github.com/tharcylojose/ecommerce-lakehouse-cdc && ./tasks.ps1 up-oltp"
    },
    en: {
      title: "E-commerce Data Lakehouse & CDC Platform",
      previewLabel: "http://localhost:8000/docs • FastAPI + PostgreSQL 16 (WAL) + MongoDB 7 (rs0)",
      shots: [
        { label: "🏛️ Swagger UI — GET /stats/oltp (200 OK)", src: "assets/demos/lakehouse-fastapi-live.png" }
      ],
      kpis: [
        ["POSTGRESQL 16 (WAL)", "24 orders • R$ 74,059"],
        ["MONGODB 7 (RS0)", "240 events + 6 chaos"],
        ["LAKEHOUSE", "CDC • Parquet • dbt"]
      ],
      bars: [48, 64, 72, 85, 80, 92, 96, 100],
      steps: [
        ["01 • LIVE OLTP FOUNDATION", "PostgreSQL 16 (wal_level=logical) + MongoDB 7 Replica Set (rs0) backed by an async FastAPI service and chaos simulator."],
        ["02 • CDC & LAKEHOUSE", "Architected for real-time CDC (Debezium + Kafka KRaft) landing Parquet files in MinIO with quality gates."],
        ["03 • MEDALLION & SCD2", "Dimensional modeling roadmap with DuckDB + dbt (SCD Type 2) orchestrated by Apache Airflow."]
      ],
      cmd: "git clone https://github.com/tharcylojose/ecommerce-lakehouse-cdc && make up-oltp"
    }
  },
  ecommerce: {
    pt: {
      title: "Pipeline de Pedidos de E-commerce",
      previewLabel: "Docker Real — Kafka (:9092) + Airflow (:8080) + PostgreSQL (:5433) + Streamlit (:8501)",
      shots: [
        { label: "📊 Painel Streamlit (2.082 Pedidos)", src: "assets/demos/ecommerce-streamlit-live.png" },
        { label: "⚙️ Apache Airflow DAG (25+ Runs OK)", src: "assets/demos/ecommerce-airflow-live.png" }
      ],
      kpis: [
        ["KAFKA → POSTGRES 16", "2.082 pedidos reais"],
        ["RECEITA ACUMULADA", "R$ 868.910,41"],
        ["AIRFLOW DAG", "25+ runs (SUCCESS)"]
      ],
      bars: [42, 68, 55, 84, 76, 95, 88, 100],
      steps: [
        ["01 • STREAMING REAL", "Eventos publicados no tópico 'pedidos' do Apache Kafka e gravados em tempo real na tabela pedidos_raw do PostgreSQL 16."],
        ["02 • ORQUESTRAÇÃO AIRFLOW", "DAG agregacao_vendas agendada a cada 5 min consolida volume e receita por categoria em analytics_vendas_por_categoria."],
        ["03 • STREAMLIT HÍBRIDO", "Dashboard conecta ao PostgreSQL no Docker local e traz modo interativo para nuvem (Streamlit Cloud 24/7)."]
      ],
      cmd: "git clone https://github.com/tharcylojose/pipeline-ecommerce && docker compose up -d"
    },
    en: {
      title: "E-commerce Order Data Pipeline",
      previewLabel: "Live Docker — Kafka (:9092) + Airflow (:8080) + PostgreSQL (:5433) + Streamlit (:8501)",
      shots: [
        { label: "📊 Streamlit Dashboard (2,082 Orders)", src: "assets/demos/ecommerce-streamlit-live.png" },
        { label: "⚙️ Apache Airflow DAG (25+ Runs OK)", src: "assets/demos/ecommerce-airflow-live.png" }
      ],
      kpis: [
        ["KAFKA → POSTGRES 16", "2,082 real orders"],
        ["GROSS REVENUE", "R$ 868,910.41"],
        ["AIRFLOW DAG", "25+ runs (SUCCESS)"]
      ],
      bars: [42, 68, 55, 84, 76, 95, 88, 100],
      steps: [
        ["01 • KAFKA STREAMING", "Order events streamed through Apache Kafka topic 'pedidos' into PostgreSQL 16 raw storage."],
        ["02 • AIRFLOW ORCHESTRATION", "DAG agregacao_vendas runs every 5 minutes to compute category-level analytical aggregations."],
        ["03 • DUAL-MODE STREAMLIT", "Connects directly to Docker PostgreSQL locally and supports interactive 24/7 Cloud simulation."]
      ],
      cmd: "git clone https://github.com/tharcylojose/pipeline-ecommerce && docker compose up -d"
    }
  },
  aws: {
    pt: {
      title: "Pipeline de Dados Cloud com LocalStack (AWS)",
      previewLabel: "LocalStack Docker (:4566) — AWS S3 + AWS DynamoDB + Boto3",
      shots: [
        { label: "☁️ Execução Real S3 + DynamoDB", src: "assets/demos/aws-localstack-live.png" }
      ],
      kpis: [
        ["BUCKET S3 RAW → CLEAN", "50 → 14 linhas válidas"],
        ["QUALIDADE PANDAS", "36 inválidas filtradas"],
        ["AWS DYNAMODB", "Auditoria gravada"]
      ],
      bars: [50, 62, 74, 65, 85, 92, 80, 96],
      steps: [
        ["01 • INGESTÃO S3 RAW", "Geração de lote CSV com inconsistências reais (espaços, e-mails mistos, idades nulas e salários inválidos) no bucket 'dados-brutos'."],
        ["02 • TRANSFORMAÇÃO PANDAS", "Higienização de strings, imputação de idade pela mediana e descarte de salários negativos/ausentes estilo função AWS Lambda."],
        ["03 • S3 PROCESSED & DYNAMODB", "Upload do dataset limpo em 'dados-tratados' via Boto3 e registro dos metadados de linhagem na tabela NoSQL 'resumo_arquivos'."]
      ],
      cmd: "git clone https://github.com/tharcylojose/pipeline-aws-local && docker compose up -d"
    },
    en: {
      title: "AWS-Style Cloud Pipeline with LocalStack",
      previewLabel: "LocalStack Docker (:4566) — AWS S3 + AWS DynamoDB + Boto3",
      shots: [
        { label: "☁️ Real S3 + DynamoDB Execution", src: "assets/demos/aws-localstack-live.png" }
      ],
      kpis: [
        ["S3 RAW → PROCESSED", "50 → 14 clean rows"],
        ["PANDAS QUALITY GATE", "36 invalid dropped"],
        ["AWS DYNAMODB", "Lineage logged"]
      ],
      bars: [50, 62, 74, 65, 85, 92, 80, 96],
      steps: [
        ["01 • S3 RAW INGESTION", "Uploads dirty CSV batches into S3 bucket 'dados-brutos' inside LocalStack container."],
        ["02 • PANDAS CLEANING", "Strips whitespace, normalizes emails, imputes missing ages via median, and filters invalid salaries."],
        ["03 • S3 CLEAN & DYNAMODB", "Writes clean CSV to 'dados-tratados' and logs run audit metrics in DynamoDB table 'resumo_arquivos'."]
      ],
      cmd: "git clone https://github.com/tharcylojose/pipeline-aws-local && docker compose up -d"
    }
  },
  polyglot: {
    pt: {
      title: "Sistema de Onboarding Híbrido (SQL & NoSQL)",
      previewLabel: "Persistência Poliglota — PostgreSQL 16 (:5432) + MongoDB 7 (:27017)",
      shots: [
        { label: "🗄️ Execução Real SQL + MongoDB", src: "assets/demos/onboarding-polyglot-live.png" }
      ],
      kpis: [
        ["BASE CRUZADA", "40 funcionários"],
        ["REGRA AUTOMÁTICA", "4 promovidos p/ ativo"],
        ["RELATÓRIO PANDAS", "SLA & % Checklist"]
      ],
      bars: [60, 75, 70, 88, 82, 90, 94, 98],
      steps: [
        ["01 • INTEGRIDADE SQL", "PostgreSQL 16 gerencia tabelas normalizadas (funcionarios, departamentos, cargos e historico_status)."],
        ["02 • FLEXIBILIDADE NOSQL", "MongoDB 7 armazena checklists dinâmicos variáveis por cargo na coleção 'onboarding_checklist'."],
        ["03 • JOIN HÍBRIDO & AUDITORIA", "Python cruza funcionario_id entre os dois bancos, atualiza status para 'ativo' ao atingir 100% e gera relatório Pandas."]
      ],
      cmd: "git clone https://github.com/tharcylojose/onboarding-sql-nosql && docker compose up -d"
    },
    en: {
      title: "Hybrid SQL & NoSQL Onboarding System",
      previewLabel: "Polyglot Persistence — PostgreSQL 16 (:5432) + MongoDB 7 (:27017)",
      shots: [
        { label: "🗄️ Real SQL + MongoDB Run", src: "assets/demos/onboarding-polyglot-live.png" }
      ],
      kpis: [
        ["CROSS-DB JOIN", "40 employees"],
        ["AUTO PROMOTION", "4 promoted to active"],
        ["PANDAS REPORT", "SLA & % Checklist"]
      ],
      bars: [60, 75, 70, 88, 82, 90, 94, 98],
      steps: [
        ["01 • SQL INTEGRITY", "PostgreSQL 16 enforces relational schemas for employees, departments, roles, and status history."],
        ["02 • NOSQL FLEXIBILITY", "MongoDB 7 stores role-specific dynamic onboarding checklists without sparse SQL columns."],
        ["03 • HYBRID ENGINE", "Python joins both engines by funcionario_id, auto-promotes 100% completed profiles, and outputs Pandas SLA metrics."]
      ],
      cmd: "git clone https://github.com/tharcylojose/onboarding-sql-nosql && docker compose up -d"
    }
  },
  falae: {
    pt: {
      title: 'Falaê Recife — Desafio "Resolve esse B.O" (Porto Digital)',
      previewLabel: "Plataforma SaaS B2G • Inteligência Operacional Urbana",
      kpis: [
        ["DURAÇÃO", "Sprint 30 Dias"],
        ["MODELO", "SaaS B2G GovTech"],
        ["ECOSSISTEMA", "Porto Digital"]
      ],
      bars: [35, 52, 68, 78, 86, 92, 96, 100],
      steps: [
        ["01 • DESAFIO REAL", "Transformar demandas operacionais urbanas da cidade do Recife em inteligência acionável para gestores públicos."],
        ["02 • CONSTRUÇÃO EM SQUAD", "Pesquisa com cidadãos/personas, definição de arquitetura de produto, modelo de negócios B2G e prototipação."],
        ["03 • ENTREGA FINAL", "Pitch executivo apresentado e validado perante banca avaliadora no Porto Digital."]
      ],
      cmd: "https://www.linkedin.com/in/tharcylojose/"
    },
    en: {
      title: 'Falaê Recife — "Resolve esse B.O" (Porto Digital)',
      previewLabel: "B2G SaaS Platform • Urban Operational Intelligence",
      kpis: [
        ["TIMELINE", "30-Day Sprint"],
        ["MODEL", "B2G GovTech SaaS"],
        ["ECOSYSTEM", "Porto Digital"]
      ],
      bars: [35, 52, 68, 78, 86, 92, 96, 100],
      steps: [
        ["01 • REAL CHALLENGE", "Turn urban operational bottlenecks in Recife into actionable data intelligence for public managers."],
        ["02 • SQUAD EXECUTION", "User discovery, persona validation, B2G product architecture, and rapid prototyping."],
        ["03 • OUTCOME", "Final executive pitch delivered to Porto Digital's evaluation panel."]
      ],
      cmd: "https://www.linkedin.com/in/tharcylojose/"
    }
  }
};

const xrayModal = document.getElementById("xray-modal");
const xrayTitle = document.getElementById("xray-modal-title");
const xrayBody = document.getElementById("xray-body");
const xrayClose = document.getElementById("xray-close");

function openXrayModal(key) {
  const entry = XRAY_DATA[key] ? XRAY_DATA[key][currentLang] : null;
  if (!entry || !xrayModal) return;

  xrayTitle.textContent = entry.title;

  const kpisHtml = entry.kpis
    .map(([lbl, val]) => `<div class="preview-kpi"><span>${lbl}</span><strong>${val}</strong></div>`)
    .join("");

  const hasShots = Array.isArray(entry.shots) && entry.shots.length > 0;
  let visualHtml = "";

  if (hasShots) {
    const tabsHtml =
      entry.shots.length > 1
        ? `<div class="modal-shot-tabs">${entry.shots
            .map(
              (s, idx) =>
                `<button type="button" class="modal-shot-tab ${idx === 0 ? "active" : ""}" data-shot-src="${s.src}">${s.label}</button>`
            )
            .join("")}</div>`
        : "";
    visualHtml = `
      ${tabsHtml}
      <div class="modal-live-shot">
        <a href="${entry.shots[0].src}" target="_blank" rel="noopener" id="modal-shot-link" title="Abrir imagem em tamanho original">
          <img src="${entry.shots[0].src}" alt="${entry.title}" id="modal-shot-img" />
        </a>
      </div>
    `;
  } else {
    const barsHtml = entry.bars
      .map((h, i) => `<div class="p-bar" style="height:${h}%; animation-delay:${i * 45}ms"></div>`)
      .join("");
    visualHtml = `<div class="preview-content" style="padding-top:0"><div class="preview-bars" aria-hidden="true">${barsHtml}</div></div>`;
  }

  const stepsHtml = entry.steps
    .map(([st, txt]) => `<div class="xray-step-box"><span>${st}</span><p>${txt}</p></div>`)
    .join("");

  const copyLbl = currentLang === "pt" ? "Copiar" : "Copy";

  xrayBody.innerHTML = `
    <div class="preview-screen">
      <div class="preview-topbar">
        <span>● ${entry.previewLabel}</span>
        <span>STATUS: DOCKER VERIFIED</span>
      </div>
      ${visualHtml}
      <div class="preview-content">
        ${kpisHtml}
      </div>
    </div>
    <div class="xray-steps-grid">${stepsHtml}</div>
    <div class="xray-cmd-bar">
      <code>${entry.cmd}</code>
      <button type="button" class="copy-cmd-btn" data-copy="${entry.cmd}">${copyLbl}</button>
    </div>
  `;

  xrayBody.querySelectorAll(".modal-shot-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      xrayBody.querySelectorAll(".modal-shot-tab").forEach((b) => b.classList.remove("active"));
      tabBtn.classList.add("active");
      const src = tabBtn.dataset.shotSrc;
      const imgEl = document.getElementById("modal-shot-img");
      const linkEl = document.getElementById("modal-shot-link");
      if (imgEl) imgEl.src = src;
      if (linkEl) linkEl.href = src;
    });
  });

  xrayBody.querySelector(".copy-cmd-btn").addEventListener("click", (e) => {
    const text = e.currentTarget.dataset.copy;
    navigator.clipboard.writeText(text);
    showToast(I18N[currentLang]["toast.copied"]);
  });

  xrayModal.classList.add("open");
  xrayModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeXrayModal() {
  if (!xrayModal) return;
  xrayModal.classList.remove("open");
  xrayModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".xray-btn, .project-live-thumb").forEach((btn) => {
  btn.addEventListener("click", () => openXrayModal(btn.dataset.xray));
});

if (xrayClose) xrayClose.addEventListener("click", closeXrayModal);
if (xrayModal) {
  xrayModal.addEventListener("click", (e) => {
    if (e.target === xrayModal) closeXrayModal();
  });
}

/* =========================================================
   7. COMMAND PALETTE (CTRL + K / >_ TERMINAL MENU)
   ========================================================= */
const cmdModal = document.getElementById("cmd-modal");
const cmdTrigger = document.getElementById("cmd-trigger");
const cmdInput = document.getElementById("cmd-input");
const cmdList = document.getElementById("cmd-list");
let selectedCmdIdx = 0;

function getCommands() {
  const pt = currentLang === "pt";
  return [
    {
      label: pt ? "🟢 Ver Projetos Rodando na Prática (Docker Live)" : "🟢 Watch Projects Running in Action (Docker Live)",
      hint: "Ao Vivo",
      action: () => document.getElementById("execucao").scrollIntoView({ behavior: "smooth" })
    },
    {
      label: pt ? "🏛️ Raio-X: Data Lakehouse & CDC (PG + Mongo + Kafka)" : "🏛️ X-Ray: Data Lakehouse & CDC Platform",
      hint: "Destaque",
      action: () => openXrayModal("lakehouse")
    },
    {
      label: pt ? "▶ Rodar Simulador Playground ETL" : "▶ Run Interactive ETL Playground",
      hint: "ETL Live",
      action: () => {
        document.getElementById("playground").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => runEtlSimulation(), 450);
      }
    },
    {
      label: pt ? "⚡ Raio-X: Pipeline E-commerce (Kafka & Airflow)" : "⚡ X-Ray: E-commerce Pipeline (Kafka & Airflow)",
      hint: "Projeto 01",
      action: () => openXrayModal("ecommerce")
    },
    {
      label: pt ? "☁️ Raio-X: Pipeline AWS LocalStack (S3 & DynamoDB)" : "☁️ X-Ray: AWS LocalStack Pipeline (S3 & DynamoDB)",
      hint: "Projeto 02",
      action: () => openXrayModal("aws")
    },
    {
      label: pt ? "🗄️ Raio-X: Onboarding Híbrido (PostgreSQL & MongoDB)" : "🗄️ X-Ray: Hybrid Onboarding (PostgreSQL & MongoDB)",
      hint: "Projeto 03",
      action: () => openXrayModal("polyglot")
    },
    {
      label: pt ? "🚀 Raio-X: Falaê Recife (Desafio Porto Digital)" : "🚀 X-Ray: Falaê Recife (Porto Digital Challenge)",
      hint: "SaaS B2G",
      action: () => openXrayModal("falae")
    },
    {
      label: pt ? "📄 Abrir Currículo ATS (PDF)" : "📄 Open ATS Resume (PDF)",
      hint: "PDF",
      action: () => window.open("assets/Curriculo_Tharcylo_Lira_ATS.pdf", "_blank")
    },
    {
      label: pt ? "📋 Copiar E-mail (tharcylofilho1@gmail.com)" : "📋 Copy Email (tharcylofilho1@gmail.com)",
      hint: "Contato",
      action: () => {
        navigator.clipboard.writeText("tharcylofilho1@gmail.com");
        showToast(I18N[currentLang]["toast.copied"]);
      }
    },
    {
      label: pt ? "🌐 Mudar idioma para Inglês (EN)" : "🌐 Switch language to Portuguese (PT)",
      hint: "PT / EN",
      action: () => toggleLanguage()
    },
    {
      label: "💼 LinkedIn (@tharcylojose)",
      hint: "Social",
      action: () => window.open("https://www.linkedin.com/in/tharcylojose/", "_blank")
    },
    {
      label: "🐙 GitHub (@tharcylojose)",
      hint: "Code",
      action: () => window.open("https://github.com/tharcylojose", "_blank")
    }
  ];
}

let filteredCommands = [];

function renderCommandList(query = "") {
  const q = query.trim().toLowerCase();
  filteredCommands = getCommands().filter(
    (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
  );
  selectedCmdIdx = 0;

  cmdList.innerHTML = filteredCommands
    .map(
      (c, idx) => `
      <li class="cmd-item ${idx === 0 ? "selected" : ""}" role="option" data-idx="${idx}">
        <span>${c.label}</span>
        <small>${c.hint}</small>
      </li>
    `
    )
    .join("");

  cmdList.querySelectorAll(".cmd-item").forEach((li) => {
    li.addEventListener("click", () => {
      const cmd = filteredCommands[parseInt(li.dataset.idx, 10)];
      closeCmdModal();
      if (cmd) cmd.action();
    });
  });
}

function openCmdModal() {
  if (!cmdModal) return;
  cmdInput.value = "";
  renderCommandList("");
  cmdModal.classList.add("open");
  cmdModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  setTimeout(() => cmdInput.focus(), 60);
}

function closeCmdModal() {
  if (!cmdModal) return;
  cmdModal.classList.remove("open");
  cmdModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

if (cmdTrigger) cmdTrigger.addEventListener("click", openCmdModal);
if (cmdModal) {
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmdModal();
  });
}
if (cmdInput) {
  cmdInput.addEventListener("input", (e) => renderCommandList(e.target.value));
}

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdModal.classList.contains("open")) closeCmdModal();
    else openCmdModal();
    return;
  }

  if (e.key === "Escape") {
    closeCmdModal();
    closeXrayModal();
    return;
  }

  if (cmdModal && cmdModal.classList.contains("open") && filteredCommands.length) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedCmdIdx = (selectedCmdIdx + 1) % filteredCommands.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedCmdIdx = (selectedCmdIdx - 1 + filteredCommands.length) % filteredCommands.length;
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = filteredCommands[selectedCmdIdx];
      closeCmdModal();
      if (chosen) chosen.action();
      return;
    } else {
      return;
    }

    cmdList.querySelectorAll(".cmd-item").forEach((li, idx) => {
      li.classList.toggle("selected", idx === selectedCmdIdx);
    });
  }
});

/* =========================================================
   8. INSTANT PT | EN LANGUAGE SWITCHER
   ========================================================= */
const langSwitch = document.getElementById("lang-switch");
const mainEl = document.querySelector("main.lang-transition");

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

  document.querySelectorAll("[data-lang-pill]").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.langPill === lang);
  });

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.dataset.i18nHtml;
    if (dict[k]) el.innerHTML = dict[k];
  });

  if (cmdInput && dict["cmd.placeholder"]) {
    cmdInput.placeholder = dict["cmd.placeholder"];
  }

  if (typedEl) {
    roleIdx = 0;
    charIdx = ROLES_BY_LANG[lang][0].length;
    typedEl.textContent = ROLES_BY_LANG[lang][0];
  }

  activatePipeline(activePipeIndex);
  if (typeof renderLiveDemo === "function") renderLiveDemo(activeLiveIdx, false);
}

function toggleLanguage() {
  const next = currentLang === "pt" ? "en" : "pt";
  if (mainEl) mainEl.classList.add("lang-fading");
  setTimeout(() => {
    applyLanguage(next);
    if (mainEl) mainEl.classList.remove("lang-fading");
  }, 150);
}

if (langSwitch) {
  langSwitch.addEventListener("click", toggleLanguage);
}

/* =========================================================
   9. FLUID PROJECT CATEGORY FILTERING
   ========================================================= */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      card.classList.remove("filtering-in");
      card.classList.add("filtering-out");
    });

    setTimeout(() => {
      let visibleIdx = 0;
      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.remove("filtering-out");
        if (matches) {
          card.classList.remove("hidden");
          card.style.setProperty("--filter-delay", `${visibleIdx * 70}ms`);
          void card.offsetWidth;
          card.classList.add("filtering-in");
          visibleIdx++;
        } else {
          card.classList.add("hidden");
        }
      });
    }, 180);
  });
});

/* =========================================================
   10. INTERACTIVE DATA NETWORK CANVAS (60FPS AMBIENT STREAM)
   ========================================================= */
const canvas = document.getElementById("data-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, nodes = [];
  const pointer = { x: -9999, y: -9999 };

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const count = Math.min(Math.max(Math.floor((width * height) / 30000), 26), 52);
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.7 + 1.1,
      accent: Math.random() > 0.45 ? "34, 211, 238" : "16, 185, 129"
    }));
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
  resizeCanvas();

  function drawNetwork() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.accent}, 0.62)`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x, dy = n.y - m.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19500) {
            const alpha = (1 - Math.sqrt(distSq) / 140) * 0.19;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        const pdx = n.x - pointer.x, pdy = n.y - pointer.y;
        const pDistSq = pdx * pdx + pdy * pdy;
        if (pDistSq < 30000) {
          const pAlpha = (1 - Math.sqrt(pDistSq) / 173) * 0.32;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(16, 185, 129, ${pAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawNetwork);
  }
  requestAnimationFrame(drawNetwork);
}

/* =========================================================
   11. TOAST & COPY EMAIL
   ========================================================= */
const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(I18N[currentLang]["toast.copied"]);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});

// Safety fallback: ensure all sections become visible smoothly if scrolled/jumped via hash
window.addEventListener("hashchange", () => {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  animateCountUp();
});
if (window.location.hash) {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  animateCountUp();
}
setTimeout(() => {
  document.querySelectorAll(".reveal").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight + 120) {
      el.classList.add("is-visible");
    }
  });
}, 350);


/* =========================================================
   12. INTERACTIVE ETL PLAYGROUND RUNNER
   ========================================================= */
const runEtlBtn = document.getElementById("run-etl-btn");
const resetEtlBtn = document.getElementById("reset-etl-btn");
const etlStages = document.querySelectorAll(".etl-stage");
const etlPlaceholder = document.getElementById("etl-placeholder");
const etlTableWrap = document.getElementById("etl-table-wrap");
const etlOutBadge = document.getElementById("etl-out-badge");
let etlRunning = false;

function resetEtlSimulation() {
  etlRunning = false;
  etlStages.forEach((s) => s.classList.remove("active", "done"));
  if (etlPlaceholder) etlPlaceholder.classList.remove("hidden");
  if (etlTableWrap) etlTableWrap.classList.add("hidden");
  if (etlOutBadge) {
    etlOutBadge.classList.remove("pill-ok");
    etlOutBadge.textContent = I18N[currentLang]["etl.waitBadge"];
  }
}

function runEtlSimulation() {
  if (etlRunning) return;
  etlRunning = true;
  etlStages.forEach((s) => s.classList.remove("active", "done"));
  if (etlPlaceholder) etlPlaceholder.classList.remove("hidden");
  if (etlTableWrap) etlTableWrap.classList.add("hidden");

  // Stage 1: Raw Ingestion
  etlStages[0].classList.add("active");
  setTimeout(() => {
    etlStages[0].classList.remove("active");
    etlStages[0].classList.add("done");
    etlStages[1].classList.add("active");
  }, 380);

  // Stage 2: Pandas Dedup & Null Quality Gate
  setTimeout(() => {
    etlStages[1].classList.remove("active");
    etlStages[1].classList.add("done");
    etlStages[2].classList.add("active");
  }, 820);

  // Stage 3: Type Cast & Analytical Commit
  setTimeout(() => {
    etlStages[2].classList.remove("active");
    etlStages[2].classList.add("done");
    if (etlPlaceholder) etlPlaceholder.classList.add("hidden");
    if (etlTableWrap) etlTableWrap.classList.remove("hidden");
    if (etlOutBadge) {
      etlOutBadge.classList.add("pill-ok");
      etlOutBadge.textContent = I18N[currentLang]["etl.doneBadge"];
    }
    etlRunning = false;
  }, 1250);
}

if (runEtlBtn) runEtlBtn.addEventListener("click", runEtlSimulation);
if (resetEtlBtn) resetEtlBtn.addEventListener("click", resetEtlSimulation);


/* =========================================================
   13. VITRINE INTERATIVA: PROJETOS RODANDO NA PRÁTICA
   ========================================================= */
const LIVE_DEMOS_DATA = [
  {
    xray: "ecommerce",
    src: "assets/demos/ecommerce-streamlit-live.png",
    repo: "https://github.com/tharcylojose/pipeline-ecommerce",
    endpoint: "http://localhost:8501 • PostgreSQL 16 (:5433) + Apache Kafka",
    alt: {
      pt: "Dashboard Streamlit conectado ao PostgreSQL 16 com 2.082 pedidos ingeridos via Apache Kafka",
      en: "Streamlit Dashboard connected to PostgreSQL 16 with 2,082 orders ingested via Apache Kafka"
    },
    kpis: {
      pt: [
        ["INGESTÃO REAL KAFKA → PG16", "2.082 pedidos gravados"],
        ["RECEITA BRUTA ACUMULADA", "R$ 868.910,41 (Ticket R$ 417,34)"],
        ["ORQUESTRAÇÃO AIRFLOW", "DAG agregacao_vendas (*/5 min)"]
      ],
      en: [
        ["REAL KAFKA → PG16 STREAM", "2,082 orders persisted"],
        ["ACCUMULATED GROSS REVENUE", "R$ 868,910.41 (Avg R$ 417.34)"],
        ["AIRFLOW ORCHESTRATION", "DAG agregacao_vendas (*/5 min)"]
      ]
    }
  },
  {
    xray: "ecommerce",
    src: "assets/demos/ecommerce-airflow-live.png",
    repo: "https://github.com/tharcylojose/pipeline-ecommerce",
    endpoint: "http://localhost:8080/dags/agregacao_vendas/grid • Apache Airflow 2.9",
    alt: {
      pt: "Apache Airflow Web UI exibindo 25 execuções verdes (success) da DAG agregacao_vendas",
      en: "Apache Airflow Web UI showing 25 green success runs of DAG agregacao_vendas"
    },
    kpis: {
      pt: [
        ["DAG AGENDADA", "agregacao_vendas (0:05:00)"],
        ["HISTÓRICO DE EXECUÇÃO", "25+ runs consecutivos SUCCESS"],
        ["TAREFA PYTHONOPERATOR", "agregar_vendas_por_categoria"]
      ],
      en: [
        ["SCHEDULED DAG", "agregacao_vendas (0:05:00)"],
        ["EXECUTION HISTORY", "25+ consecutive SUCCESS runs"],
        ["PYTHONOPERATOR TASK", "agregar_vendas_por_categoria"]
      ]
    }
  },
  {
    xray: "lakehouse",
    src: "assets/demos/lakehouse-fastapi-live.png",
    repo: "https://github.com/tharcylojose/ecommerce-lakehouse-cdc",
    endpoint: "http://localhost:8000/docs#/Observabilidade/stats_oltp • FastAPI + PG16 WAL + Mongo rs0",
    alt: {
      pt: "Swagger UI da API FastAPI retornando HTTP 200 com contagens reais do PostgreSQL 16 e MongoDB 7",
      en: "FastAPI Swagger UI returning HTTP 200 with real PostgreSQL 16 and MongoDB 7 counts"
    },
    kpis: {
      pt: [
        ["POSTGRESQL 16 (WAL CDC)", "25 clientes • 24 pedidos (R$ 74.059,22)"],
        ["MONGODB 7 REPLICA SET", "240 eventos clickstream + 10 reviews"],
        ["TESTE DE RESILIÊNCIA", "6 eventos de caos detectados"]
      ],
      en: [
        ["POSTGRESQL 16 (WAL CDC)", "25 customers • 24 orders (R$ 74,059.22)"],
        ["MONGODB 7 REPLICA SET", "240 clickstream events + 10 reviews"],
        ["CHAOS ENGINEERING", "6 anomalous chaos events isolated"]
      ]
    }
  },
  {
    xray: "aws",
    src: "assets/demos/aws-localstack-live.png",
    repo: "https://github.com/tharcylojose/pipeline-aws-local",
    endpoint: "docker://localstack:4566 • AWS S3 (raw/processed) + AWS DynamoDB + Boto3",
    alt: {
      pt: "Execução real do pipeline ETL com LocalStack S3 e DynamoDB em container Docker",
      en: "Real execution of AWS S3 and DynamoDB ETL pipeline on Docker LocalStack"
    },
    kpis: {
      pt: [
        ["INGESTÃO BUCKET S3 RAW", "clientes_lote_01.csv (50 linhas)"],
        ["LIMPEZA PANDAS → S3 CLEAN", "14 linhas válidas • 36 filtradas"],
        ["AUDITORIA AWS DYNAMODB", "Tabela resumo_arquivos atualizada"]
      ],
      en: [
        ["S3 RAW BUCKET INGESTION", "clientes_lote_01.csv (50 rows)"],
        ["PANDAS CLEAN → S3 PROCESSED", "14 valid rows • 36 filtered"],
        ["AWS DYNAMODB LINEAGE", "resumo_arquivos audit item saved"]
      ]
    }
  },
  {
    xray: "polyglot",
    src: "assets/demos/onboarding-polyglot-live.png",
    repo: "https://github.com/tharcylojose/onboarding-sql-nosql",
    endpoint: "docker://onboarding_postgres:5432 + onboarding_mongo:27017 • Python + Pandas",
    alt: {
      pt: "Execução real cruzando PostgreSQL 16 e MongoDB 7 com promoção automática de status e relatório Pandas",
      en: "Real execution joining PostgreSQL 16 and MongoDB 7 with automated status promotion and Pandas report"
    },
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
    }
  }
];

let activeLiveIdx = 0;
const liveTabs = document.querySelectorAll(".live-tab");
const liveImg = document.getElementById("live-demo-img");
const liveEndpoint = document.getElementById("live-endpoint-url");
const liveKpisBar = document.getElementById("live-kpis-bar");
const liveOpenXray = document.getElementById("live-open-xray");
const liveZoomLink = document.getElementById("live-zoom-link");
const liveRepoLink = document.getElementById("live-repo-link");
const liveImgTrigger = document.getElementById("live-img-trigger");

function renderLiveDemo(idx, animate = true) {
  const item = LIVE_DEMOS_DATA[idx];
  if (!item || !liveImg) return;
  activeLiveIdx = idx;

  liveTabs.forEach((t, i) => {
    const isAct = i === idx;
    t.classList.toggle("active", isAct);
    t.setAttribute("aria-selected", isAct ? "true" : "false");
  });

  const applyContent = () => {
    liveImg.src = item.src;
    liveImg.alt = item.alt[currentLang] || item.alt.pt;
    if (liveEndpoint) liveEndpoint.textContent = item.endpoint;
    if (liveZoomLink) liveZoomLink.href = item.src;
    if (liveRepoLink) liveRepoLink.href = item.repo;
    if (liveOpenXray) liveOpenXray.dataset.xrayTarget = item.xray;
    if (liveKpisBar) {
      const kpis = item.kpis[currentLang] || item.kpis.pt;
      liveKpisBar.innerHTML = kpis
        .map(([lbl, val]) => `<div class="live-kpi-chip"><span>${lbl}</span><strong>${val}</strong></div>`)
        .join("");
    }
  };

  if (animate) {
    liveImg.classList.add("is-switching");
    setTimeout(() => {
      applyContent();
      liveImg.classList.remove("is-switching");
    }, 150);
  } else {
    applyContent();
  }
}

liveTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const idx = parseInt(tab.dataset.liveIdx, 10);
    renderLiveDemo(idx, true);
  });
});

if (liveOpenXray) {
  liveOpenXray.addEventListener("click", () => {
    openXrayModal(liveOpenXray.dataset.xrayTarget || "ecommerce");
  });
}

if (liveImgTrigger) {
  liveImgTrigger.addEventListener("click", () => {
    const current = LIVE_DEMOS_DATA[activeLiveIdx];
    if (current) openXrayModal(current.xray);
  });
}
