const botaoVoltar = document.querySelector(".voltar")
const sectionDetalhesProduto = document.querySelector(".produto_detalhes")
const sectionProduto = document.querySelector(".produtos")

/* ocultar o botão Voltar e a secção de detalhes do produtos */

botaoVoltar.style.display = "none"
sectionDetalhesProduto.style.display = "none"


const numberFormat = new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: 'AOA',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
})

const getProducts = async () => {
    const response = await fetch('js/products.json')
    const data = await response.json()
    //console.log(data)
    return data
}

const generateCard = async () => {

    const products = await getProducts()

    products.map(product =>{
        let card = document.createElement('div')
        card.classList.add('card_produto')

        card.innerHTML = `
            <div class="card_produto">
                    <figure>
                        <img src="images/${product.image}" alt="${product.product_model}">   
                    </figure>
                    <div class="card_produto_detalhes">
                        <h4>${product.product_name}</h4>
                        <h5>${product.product_model}</h5>
                    </div>
                    <h6>${numberFormat.format(product.price)}</h6>
                </div>
        `
        const listatProduto = document.querySelector('.lista_produtos')
        listatProduto.appendChild(card)

        card.addEventListener('click', () => {
            // mostrar botão Voltar e página de detalhes do produto

            sectionProduto.style.display = "none"

            sectionDetalhesProduto.style.display = "grid"
            botaoVoltar.style.display = "block"
        })
        
    })
}

generateCard()

botaoVoltar.addEventListener('click', () => {
    
            sectionProduto.style.display = "flex"

            sectionDetalhesProduto.style.display = "none"
            botaoVoltar.style.display = "none"
})