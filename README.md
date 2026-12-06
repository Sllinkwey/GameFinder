# 🎮 GameFinder — Recomendador Inteligente de Jogos

## 1. Apresentação do Projeto

O **GameFinder** é um sistema de recomendação inteligente de jogos desenvolvido como projeto acadêmico, utilizando a linguagem de programação **Prolog** para representar conhecimentos, regras e restrições relacionadas à escolha de jogos.

O objetivo do sistema é auxiliar os usuários a encontrar jogos que correspondam às suas preferências, considerando características como gênero, plataforma, preço, modo de jogo, dificuldade, duração e classificação etária.

O projeto combina a programação lógica com tecnologias de desenvolvimento web, oferecendo uma interface interativa, intuitiva e responsiva.

## 2. Objetivo

Desenvolver um recomendador inteligente capaz de analisar as preferências dos usuários e apresentar jogos compatíveis com os critérios selecionados.

O sistema utiliza conhecimentos representados em Prolog para realizar consultas e aplicar regras de recomendação, permitindo que o usuário encontre opções de acordo com suas necessidades.

## 3. Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias:

- **Prolog:** representação dos conhecimentos, fatos, regras e restrições utilizados pelo recomendador.
- **Tau Prolog:** execução da lógica Prolog diretamente no navegador.
- **HTML5:** estruturação das páginas e dos elementos da interface.
- **CSS3:** estilização, organização visual, animações e responsividade.
- **JavaScript:** integração entre a interface e o Prolog, manipulação dos dados e interatividade.
- **Git e GitHub:** controle de versão e armazenamento do código-fonte.
- **GitHub Pages:** publicação e disponibilização do sistema na internet.

## 4. Funcionalidades do Sistema

O GameFinder possui as seguintes funcionalidades:

### 4.1. Recomendação de jogos

O usuário pode selecionar suas preferências para receber recomendações de jogos compatíveis com os critérios informados.

### 4.2. Filtros de recomendação

O sistema permite filtrar os jogos considerando:

- Gênero;
- Plataforma;
- Preço;
- Modo de jogo;
- Dificuldade;
- Duração;
- Classificação etária.

### 4.3. Compatibilidade

Os jogos recomendados recebem uma pontuação de compatibilidade, permitindo que o usuário visualize quais opções mais correspondem às suas preferências.

### 4.4. Busca por jogos

O usuário pode pesquisar jogos pelo nome, facilitando a localização de títulos específicos no catálogo.

### 4.5. Jogos semelhantes

O sistema apresenta sugestões de jogos semelhantes, permitindo descobrir outras opções relacionadas ao título selecionado.

### 4.6. Comparação de jogos

O usuário pode selecionar jogos para comparar suas características e facilitar a escolha.

### 4.7. Perfil gamer

O sistema disponibiliza opções relacionadas ao perfil do jogador, permitindo considerar diferentes preferências durante a recomendação.

### 4.8. Favoritos

É possível marcar jogos como favoritos para facilitar sua identificação e consulta.

### 4.9. Ordenação dos resultados

Os resultados podem ser organizados para facilitar a visualização das recomendações.

### 4.10. Recomendação surpresa

O sistema oferece uma opção de recomendação aleatória, permitindo que o usuário descubra jogos sem precisar escolher todos os critérios.

### 4.11. Interface interativa

A interface apresenta cards com informações dos jogos, capas, imagens adicionais, janelas de detalhes, animações e elementos interativos.

## 5. Funcionamento da Inteligência Lógica

A parte inteligente do GameFinder é desenvolvida em Prolog.

O conhecimento do sistema é organizado por meio de fatos e regras.

**Fatos:** representam as informações cadastradas sobre os jogos, como nome, gênero, plataforma, preço, modo de jogo, dificuldade, duração e classificação etária.

**Regras:** estabelecem as condições utilizadas para analisar os jogos e identificar quais correspondem às preferências informadas pelo usuário.

**Restrições:** permitem limitar os resultados de acordo com os critérios selecionados, evitando recomendações incompatíveis com as condições estabelecidas.

O sistema também utiliza uma pontuação de compatibilidade para auxiliar na organização e apresentação dos resultados.

A integração com o Tau Prolog permite executar as consultas lógicas diretamente no navegador, conectando a base de conhecimento à interface desenvolvida em JavaScript.

## 6. Estrutura do Projeto

A organização dos arquivos está dividida da seguinte maneira:

```text
GameFinder/
│
├── assets/
│   ├── capas/
│   └── contracapas/
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   └── prolog.js
│
├── prolog/
│   └── gamefinder.pl
│
├── index.html
│
└── README.md
```

### Descrição dos arquivos e pastas

- **assets/capas:** armazena as imagens das capas dos jogos.
- **assets/contracapas:** armazena imagens adicionais utilizadas na apresentação dos jogos.
- **css/style.css:** contém os estilos visuais da aplicação.
- **js/app.js:** controla as funcionalidades e interações da interface.
- **js/prolog.js:** realiza a integração entre JavaScript e o mecanismo Tau Prolog.
- **prolog/gamefinder.pl:** contém a base de conhecimento, os fatos e as regras do recomendador.
- **index.html:** arquivo principal da aplicação.
- **README.md:** documentação do projeto.

## 7. Como Executar o Projeto

O GameFinder pode ser acessado diretamente pela internet, por meio do GitHub Pages.

**Endereço oficial:**

https://sllinkwey.github.io/GameFinder/

Para executar o projeto localmente:

1. Faça o download ou clone deste repositório.
2. Abra a pasta GameFinder no Visual Studio Code.
3. Utilize uma extensão de servidor local, como o Live Server.
4. Abra o arquivo `index.html` pelo servidor local.
5. Utilize os filtros e as funcionalidades disponíveis na interface.

Não é necessário instalar um servidor Prolog separado, pois o projeto utiliza o Tau Prolog para executar a lógica diretamente no navegador.

## 8. Publicação e Controle de Versão

O código-fonte do GameFinder está armazenado no GitHub, permitindo acompanhar as alterações e manter o histórico de desenvolvimento.

**Repositório:**

https://github.com/Sllinkwey/GameFinder

**Aplicação publicada:**

https://sllinkwey.github.io/GameFinder/

A publicação foi realizada utilizando o GitHub Pages.

## 9. Considerações Finais

O desenvolvimento do GameFinder possibilitou a aplicação prática dos conceitos de programação lógica por meio da linguagem Prolog, demonstrando como fatos, regras e restrições podem ser utilizados na construção de um sistema de recomendação inteligente.

A integração entre Prolog, JavaScript, HTML e CSS permitiu desenvolver uma aplicação web interativa, na qual o conhecimento lógico é utilizado para auxiliar o usuário na escolha de jogos.

Além de aplicar os conteúdos estudados, o projeto demonstra uma possibilidade de utilização da inteligência lógica na resolução de um problema do mundo real.

---

## 10. Identificação Acadêmica

**Projeto:** GameFinder — Recomendador Inteligente de Jogos

**Aluno:** Marcus Vinícius dos Santos Marinho

**Instituição:** Unirv - Universidade de Rio Verde

**Curso:** Engenharia de Software

**Disciplina:** Logica Aplicada a Computação

**Professor(a):** Vinicius Martinez de Oliveira

**Ano:** 2026
