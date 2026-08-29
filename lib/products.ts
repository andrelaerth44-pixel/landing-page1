// ============================================================================
// CATÁLOGO DE PRODUTOS
// ============================================================================
// Adicione seus produtos reais neste arquivo. Cada produto vira um card
// automaticamente na seção de produtos. NÃO HÁ PRODUTOS DE EXEMPLO — a lista
// começa vazia e a página exibe um estado de "em breve" até você preencher.
//
// Como adicionar um produto:
// 1. Copie o modelo abaixo dentro do array `products`.
// 2. Preencha apenas os campos que você tiver (os opcionais podem ficar de
//    fora — eles simplesmente não aparecem no card).
// 3. Use o `link` exato fornecido pela plataforma (Hotmart, AliExpress, link
//    próprio, WhatsApp, etc.). Esse link nunca é alterado pela página.
//
// {
//   id: "identificador-unico",
//   name: "Nome exato do produto",
//   description: "Descrição fornecida por você",
//   image: "/caminho-ou-url-da-imagem.jpg",
//   price: 197.0,
//   previousPrice: 297.0,
//   category: "Categoria do produto",
//   type: "digital", // ou "physical"
//   platform: "Hotmart", // ou "AliExpress", "Loja própria", etc.
//   benefits: ["Benefício 1", "Benefício 2"],
//   ctaLabel: "Comprar agora",
//   link: "https://link-oficial-do-produto.com",
//   featured: false, // true para aparecer na seção de Ofertas
// }
// ============================================================================

export type ProductType = "digital" | "physical"

export interface Product {
  id: string
  name: string
  description?: string
  image?: string
  price?: number
  previousPrice?: number
  category?: string
  type?: ProductType
  platform?: string
  benefits?: string[]
  ctaLabel?: string
  link: string
  featured?: boolean
}

export const products: Product[] = [
  {
    id: "toalhas-premium",
    name: "Pacote de Toalhas Premium Macias e Absorventes",
    description:
      "Adequadas para uso doméstico, toalhas de banho e toalhas de rosto em uma variedade de cores.",
    image: "/products/toalhas-premium.png",
    price: 17.61,
    previousPrice: 35.93,
    category: "Casa",
    type: "physical",
    platform: "AliExpress",
    ctaLabel: "Comprar agora",
    link: "https://s.click.aliexpress.com/e/_c3Cb6Sjt",
    featured: true,
  },
  {
    id: "kit-manicure",
    name: "Kit Cortador de Unha Manicure Portátil",
    description: "Estojo com pinça, tesoura e organizador de couro de luxo.",
    image: "/products/kit-manicure.png",
    price: 29.99,
    category: "Beleza",
    type: "physical",
    platform: "AliExpress",
    ctaLabel: "Comprar agora",
    link: "https://s.click.aliexpress.com/e/_c3gKNoKr",
  },
  {
    id: "suporte-tripe-celular",
    name: "Suporte Tripé de Celular com Base de Mesa",
    description: "Ajustável, ângulo 360°, ideal para vídeos e chamadas.",
    image: "/products/suporte-tripe-celular.png",
    price: 24.99,
    category: "Eletrônicos",
    type: "physical",
    platform: "AliExpress",
    ctaLabel: "Comprar agora",
    link: "https://s.click.aliexpress.com/e/_c4nJGuBt",
  },
  {
    id: "brocas-titanio",
    name: "Brocas HSS Titânio Revestido (Kit 50/100 peças)",
    description:
      "Conjunto de aço de alta velocidade, ferramentas elétricas de qualidade — 1mm, 1.5mm, 2mm, 2.5mm, 3mm.",
    image: "/products/brocas-titanio.png",
    price: 6.99,
    previousPrice: 42.33,
    category: "Ferramentas",
    type: "physical",
    platform: "AliExpress",
    ctaLabel: "Comprar agora",
    link: "https://s.click.aliexpress.com/e/_c4EbgG8j",
    featured: true,
  },
  {
    id: "hotmart-t107072634l",
    name: "Emagreça no Pós-Parto",
    description:
      "Guia prático criado especificamente para a realidade de quem acabou de virar mãe. Nada de dietas restritivas ou treinos de uma hora por dia — um método realista, construído em pequenos passos que cabem entre uma mamada e outra.",
    image: "/products/emagreca-pos-parto.png",
    category: "Saúde e Bem-estar",
    type: "digital",
    platform: "Hotmart",
    ctaLabel: "Quero o guia",
    link: "https://go.hotmart.com/T107072634L?dp=1",
  },
  {
    id: "hotmart-h107197902w",
    name: "Desafio Corpo Leve — O Método dos 21 Dias",
    description:
      "Emagreça com saúde, consistência e prazer, sem dietas malucas, sem sofrimento e sem efeito sanfona. Se você já tentou várias dietas que funcionaram por um tempo e depois voltou tudo, o problema nunca foi a sua força de vontade — foi o método que te deram.",
    image: "/products/desafio-corpo-leve.png",
    category: "Saúde e Bem-estar",
    type: "digital",
    platform: "Hotmart",
    ctaLabel: "Aceitar o desafio",
    link: "https://go.hotmart.com/H107197902W?dp=1",
    featured: true,
  },
  {
    id: "hotmart-p107052616x",
    name: "Guia Definitivo — Entendendo o Autismo",
    description:
      "Guia completo, claro e baseado em evidências científicas atuais, criado para quem deseja realmente compreender o Transtorno do Espectro Autista (TEA) de forma profunda, respeitosa e prática.",
    image: "/products/guia-autismo-vol1.png",
    category: "Educação",
    type: "digital",
    platform: "Hotmart",
    ctaLabel: "Ver produto",
    link: "https://go.hotmart.com/P107052616X",
  },
  {
    id: "hotmart-i107059666c",
    name: "Guia Definitivo Vol. 2 — Aplicação Prática",
    description:
      "A sequência do Volume 1, agora saindo da teoria e entrando na prática do dia a dia de quem convive, cuida, educa ou trabalha com pessoas autistas.",
    image: "/products/guia-autismo-vol2.png",
    category: "Educação",
    type: "digital",
    platform: "Hotmart",
    ctaLabel: "Ver produto",
    link: "https://go.hotmart.com/I107059666C?dp=1",
  },
  {
    id: "amazon-b0hcw63kzx",
    name: "Desafio Corpo Leve — O Método dos 21 Dias",
    description:
      "Emagreça com saúde, consistência e prazer, sem dietas malucas, sem sofrimento e sem efeito sanfona. Você já tentou várias dietas que funcionaram por um tempo e depois voltaram tudo? O problema nunca foi a sua força de vontade. Foi o método que te deram.",
    image: "/products/desafio-corpo-leve-amazon.png",
    category: "Saúde e Bem-estar",
    type: "physical",
    platform: "Amazon",
    ctaLabel: "Ver na Amazon",
    link: "https://amazon.com.br/dp/B0HCW63KZX",
  },
  {
    id: "hotmart-n107192067x",
    name: "Planner dos 30 Dias — Método Prático",
    description:
      "Planner completo para acompanhar sua jornada durante 30 dias. Registre alimentação, movimento, sono, emoções, conquistas e dificuldades, e revise seu progresso semanalmente para transformar o conteúdo do programa em ações diárias.",
    image: "/products/planner-30-dias.png",
    category: "Saúde e Bem-estar",
    type: "digital",
    platform: "Hotmart",
    ctaLabel: "Quero o planner",
    link: "https://go.hotmart.com/N107192067X?dp=1",
  },
]

export function getDiscountPercentage(product: Product): number | null {
  if (!product.price || !product.previousPrice) return null
  if (product.previousPrice <= product.price) return null
  const discount = ((product.previousPrice - product.price) / product.previousPrice) * 100
  return Math.round(discount)
}

export function formatPrice(value?: number): string | null {
  if (value === undefined || value === null) return null
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function getCategories(items: Product[]): string[] {
  const set = new Set<string>()
  for (const item of items) {
    if (item.category) set.add(item.category)
  }
  return Array.from(set)
}

export function getFeaturedProducts(items: Product[]): Product[] {
  return items.filter((item) => item.featured)
}
