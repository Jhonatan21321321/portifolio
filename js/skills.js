// js/skills.js — monta o carrossel de skills a partir de uma única lista
// Itens que começam com "*" ficam em destaque (cor primária).
(function () {
  var LINHAS = {
    dados: [
      "Python", "SQL", "Snowflake", "BigQuery", "Databricks", "Apache Spark",
      "Apache Airflow", "Supabase", "PostgreSQL", "MySQL", "MongoDB", "Firebase",
      "DuckDB", "ETL / ELT", "Data Modeling", "Data Governance",
    ],
    cloud: [
      "*@jhonatan.xyz", "GCP", "AWS S3", "AWS RDS", "OCI", "Azure", "Terraform",
      "Docker", "Kubernetes", "Git", "GitHub", "IAM", "Serverless", "API REST", "Postman",
    ],
    bi: [
      "Power BI", "Tableau", "Looker", "QuickSight", "Grafana", "Streamlit",
      "Flourish", "Excel", "Google Sheets", "Apps Script", "AppSheet", "VBA",
      "Jupyter Notebook", "Google Colab", "Figma", "KPIs", "Dashboards",
    ],
    ia: [
      "*Data Engineering", "Machine Learning", "Vertex AI", "Gemini",
      "Prompt Engineering", "AI Automation", "Web Scraping", "OCR", "Zendesk API",
      "Tampermonkey", "TypeScript", "JavaScript", "React", "Node.js", "PHP",
      "Arduino", "VSCode",
    ],
  };

  function montarLinha(linha) {
    var itens = LINHAS[linha.dataset.skills];
    if (!itens) return;
    linha.textContent = "";
    // duas cópias: o CSS anima a 1ª e a 2ª para o loop contínuo
    for (var c = 0; c < 2; c++) {
      var bloco = document.createElement("div");
      itens.forEach(function (nome) {
        var span = document.createElement("span");
        if (nome.charAt(0) === "*") {
          span.className = "adriwco";
          nome = nome.slice(1);
        }
        span.textContent = nome;
        bloco.appendChild(span);
      });
      linha.appendChild(bloco);
    }
  }

  function iniciar() {
    document.querySelectorAll(".scroll[data-skills]").forEach(montarLinha);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
