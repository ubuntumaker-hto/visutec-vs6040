VISUTEC VS6040 - versão inicial do hub

Arquivos principais:
- index.html       página inicial do hub
- guia.html        versão web do Guia Rápido
- style.css        estilos compartilhados
- script.js        JavaScript mínimo
- docs/            PDF original
- calibracao/      padrões SVG
- assets/images/   imagens extraídas do guia

Para instalar no repositório local:
1. Copie o conteúdo desta pasta para ~/Dev/visutec-vs6040/
2. Confira localmente (por exemplo: python3 -m http.server 8080)
3. Acesse http://localhost:8080
4. Quando estiver satisfeito:
   git add .
   git commit -m "Cria hub e guia interativo da Visutec VS6040"
   git push

ATENÇÃO:
Os cards dos dois geradores ainda usam o texto "Adicionar link".
Substitua o href de cada botão em index.html quando definirmos as URLs.
