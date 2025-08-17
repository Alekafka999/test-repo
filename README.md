# Landing Page Personalizável

## Como Personalizar para Diferentes Clientes

### 1. Informações da Empresa
Edite o arquivo `script.js` na seção CONFIG:

```javascript
const CONFIG = {
    company: {
        name: "Nome da Empresa",
        phone: "5511999999999", // Número do WhatsApp
        email: "contato@empresa.com",
        whatsappMessage: "Mensagem inicial do WhatsApp"
    },
    colors: {
        primary: "#4CAF50", // Cor principal
        secondary: "#45a049" // Cor secundária
    }
};
```

### 2. Conteúdo das Seções
- **Hero**: Edite o título e subtítulo no HTML
- **Empresas**: Modifique o texto e lista de benefícios
- **Produtos**: Altere os cards de produtos
- **Contato**: Atualize informações de contato

### 3. Imagens
Substitua os links das imagens placeholder por imagens reais:
- Imagem principal (hero)
- Imagem da seção empresas
- 3 imagens dos produtos

### 4. Cores e Estilo
- Modifique as cores no arquivo `styles.css`
- Ou use a função `customizePage()` no JavaScript

## Estrutura dos Arquivos
- `landing-page.html` - Estrutura principal
- `styles.css` - Estilos e layout
- `script.js` - Funcionalidades e configurações
- `README.md` - Este arquivo de instruções

## Como Usar
1. Abra o arquivo `landing-page.html` no navegador
2. Personalize as configurações conforme necessário
3. Substitua as imagens placeholder
4. Teste o botão do WhatsApp
5. Entregue ao cliente

## Recursos Incluídos
✅ Design responsivo
✅ Navegação suave
✅ Botão WhatsApp flutuante
✅ Formulário de contato
✅ 5 imagens distribuídas
✅ Animações ao scroll
✅ Fácil personalização