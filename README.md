# Projeto Site de Vendas

Este projeto é um site de vendas que permite a gestão de produtos e usuários. Abaixo estão as informações sobre a estrutura do projeto e como configurá-lo.

## Estrutura do Projeto

```
site-vendas
├── src
│   ├── index.ts               # Ponto de entrada da aplicação
│   ├── controllers             # Controladores que gerenciam a lógica do site
│   │   └── index.ts
│   ├── models                  # Modelos de dados da aplicação
│   │   └── index.ts
│   ├── routes                  # Definição das rotas da aplicação
│   │   └── index.ts
│   ├── services                # Lógica de negócios da aplicação
│   │   └── index.ts
│   ├── views                   # Estrutura HTML do site
│   │   └── index.html
│   └── types                   # Interfaces para tipagem em TypeScript
│       └── index.ts
├── public                      # Arquivos públicos, como CSS
│   └── styles.css
├── package.json                # Configuração do npm
├── tsconfig.json              # Configuração do TypeScript
└── README.md                   # Documentação do projeto
```

## Instalação

1. Clone o repositório:
   ```
   git clone <URL_DO_REPOSITORIO>
   ```

2. Navegue até o diretório do projeto:
   ```
   cd site-vendas
   ```

3. Instale as dependências:
   ```
   npm install
   ```

## Uso

Para iniciar o servidor, execute o seguinte comando:
```
npm start
```

O site estará disponível em `http://localhost:3000`.

## Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir um pull request ou relatar problemas.
