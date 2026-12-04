# Calculadora de IMC

Aplicação web em **React + TypeScript** para cálculo e classificação do Índice de Massa Corporal (IMC), com validação de formulário tipada via **Formik + Yup** e interface responsiva com **Chakra UI**.

---

## Problema e Solução

**Problema:** Formulários simples de saúde muitas vezes aceitam entradas inválidas (valores negativos, texto ou formatos inconsistentes) e não oferecem feedback claro sobre a faixa de classificação do resultado.

**Solução:** Uma interface direta e responsiva que valida peso e altura em tempo real com **Formik + Yup**, calcula o IMC e exibe imediatamente a classificação correspondente (Abaixo do peso, Normal, Sobrepeso ou Obesidade) com feedback visual limpo.

---

## Stack e Estrutura

### Tecnologias
- **React 18** + **TypeScript**
- **Vite** (build e servidor de desenvolvimento)
- **Chakra UI** + **Framer Motion** (interface e animações)
- **Formik** + **Yup** (gerenciamento e validação de formulários)
- **TanStack Router** (roteamento tipado)

### Estrutura
```text
calculadora-imc/
├── src/
│   ├── components/
│   │   ├── Body/            # Layout principal da aplicação
│   │   ├── Calculator/      # Formulário e validação (Formik + Yup)
│   │   └── ClassifyImc/     # Classificação visual das faixas de IMC
│   ├── pages/Home/          # Página principal
│   └── routes/              # Rotas TanStack Router
├── package.json
└── vite.config.js
```

---

## Como Rodar Localmente

### Pré-requisitos
- Node.js 18+

### Instalação e Execução
```bash
git clone https://github.com/Guirn13/calculadora-imc.git
cd calculadora-imc
npm install
npm run dev
```

*(O projeto não exige variáveis de ambiente para execução local.)*

### Build de Produção
```bash
npm run build
```

---

## Demonstração

> Em breve: print da tela de cálculo e classificação de IMC.

---

## Autor

**Guilherme Neves** — [GitHub](https://github.com/Guirn13) • [Portfólio](https://guirn.com.br) • [LinkedIn](https://www.linkedin.com/in/guilherme-neves-868090231/)
