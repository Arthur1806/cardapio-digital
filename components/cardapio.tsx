"use client"

import DishOrbitCarousel, { type Dish, type DishSize } from "@/components/ui/dish-orbit-carousel"
import AcaiFlorestaLogo from "@/components/acai-floresta-logo"
import { ACAI_BACKDROP } from "@/components/acai-backdrop"

// Prefixo do basePath (GitHub Pages serve em /<repo>); <img> comum não recebe o prefixo sozinho.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

const IFOOD_URL = "https://www.ifood.com.br/delivery/brasilia-df/acai-floresta-asa-norte/1189e49b-45f3-4caf-a0a0-8579fed7414d"
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Açaí Floresta 303 Norte Brasília")

// Mesma tabela de tamanhos para todos os itens, por enquanto.
const SIZES: DishSize[] = [
  { label: "Copo térmico 300 ml", price: "R$ 32,90" },
  { label: "Copo térmico 500 ml", price: "R$ 44,90" },
  { label: "Copo térmico 700 ml", price: "R$ 52,90" },
]

// Nota da loja no iFood (5.0), repetida em cada item.
const base = {
  rating: 5,
  ratingNote: "nota da loja\nno iFood",
  price: SIZES[0].price,
  priceNote: "a partir de · copo 300 ml",
  sizes: SIZES,
}

// Salgados: preço único, sem tabela de tamanhos.
const salgado = {
  rating: 5,
  ratingNote: "nota da loja\nno iFood",
  price: "R$ 19,00",
  priceNote: "unidade",
}

const dishes: Dish[] = [
  {
    ...base,
    title: "Açaí",
    subtitle: "Puro",
    eyebrow: "Batido na hora",
    label: "Açaí puro",
    image: BASE + "/produtos/acai-puro.webp",
    alt: "Copo de açaí puro cremoso com o logo Açaí Floresta",
    description: "100% puro e batido na hora. Adoce com mel, guaraná ou mascavo e bata com banana, morango ou whey: você decide.",
    tags: ["Sem açúcar", "Vegano"],
    accent: "#b98ad6",
  },
  {
    ...base,
    title: "Açaí",
    subtitle: "Tradicional",
    eyebrow: "Banana prata e xarope de guaraná",
    label: "Açaí tradicional",
    image: BASE + "/produtos/acai-puro.webp",
    alt: "Copo de açaí tradicional com o logo Açaí Floresta",
    description: "Batido com banana prata e adoçado na medida com xarope de guaraná. Cremoso, suave e no jeitinho tradicional.",
    tags: ["Sem lactose", "Contém banana"],
    accent: "#f3d36b",
  },
  {
    ...base,
    title: "Açaí",
    subtitle: "Termogênico",
    eyebrow: "Energia que vem da natureza",
    label: "Açaí termogênico",
    image: BASE + "/produtos/acai-puro.webp",
    alt: "Copo de açaí termogênico com o logo Açaí Floresta",
    description: "Nosso açaí puro batido com hortelã, gengibre e açúcar mascavo. Refrescante, revigorante e de sabor marcante.",
    tags: ["Hortelã", "Gengibre", "Mascavo"],
    accent: "#9fd8a4",
  },
  {
    ...base,
    title: "Casadinho",
    subtitle: "Ninho",
    eyebrow: "Açaí & creme de Ninho",
    label: "Casadinho ninho",
    image: BASE + "/produtos/casadinho-ninho.webp",
    alt: "Copo com metade açaí e metade creme de Ninho",
    description: "Açaí batido com banana prata e xarope de guaraná, lado a lado com o creme de Ninho suave e irresistível.",
    tags: ["Creme de Ninho", "Banana prata"],
    accent: "#ecd3ae",
  },
  {
    ...base,
    title: "Casadinho",
    subtitle: "Morango",
    eyebrow: "Açaí & creme de morango",
    label: "Casadinho morango",
    image: BASE + "/produtos/casadinho-morango.webp",
    alt: "Copo com metade açaí e metade creme de morango",
    description: "Açaí batido com banana prata e xarope de guaraná, lado a lado com o creme de morango suave e marcante.",
    tags: ["Creme de morango", "2 acomp. grátis"],
    accent: "#f5a0b4",
  },
  {
    ...base,
    title: "Casadinho",
    subtitle: "Maracujá",
    eyebrow: "Açaí & creme de maracujá",
    label: "Casadinho maracujá",
    image: BASE + "/produtos/casadinho-maracuja.webp",
    alt: "Copo com metade açaí e metade creme de maracujá",
    description: "Açaí batido com banana prata e xarope de guaraná, lado a lado com o creme de maracujá suave e marcante.",
    tags: ["Creme de maracujá", "2 acomp. grátis"],
    accent: "#f8bf55",
  },
  {
    ...base,
    title: "Casadinho",
    subtitle: "Cupuaçu",
    eyebrow: "Açaí & creme de cupuaçu",
    label: "Casadinho cupuaçu",
    image: BASE + "/produtos/casadinho-cupuacu.webp",
    alt: "Copo com metade açaí e metade creme de cupuaçu",
    description: "Açaí batido com banana prata e xarope de guaraná, lado a lado com o creme de cupuaçu, sabor da Amazônia.",
    tags: ["Creme de cupuaçu", "2 acomp. grátis"],
    accent: "#f0dc8c",
  },
  {
    ...salgado,
    title: "Mini calzone",
    subtitle: "Frango",
    eyebrow: "Salgado · frango, queijo & requeijão",
    label: "Calzone frango",
    image: BASE + "/produtos/calzone-frango.webp",
    alt: "Mini calzone de frango desfiado cortado ao meio",
    description: "Mini calzone irresistível, feito com filé de peito de frango desfiado bem temperado, queijo derretido e requeijão cremoso, tudo envolvido em uma massa com poucos ingredientes e muito sabor!",
    tags: ["Frango desfiado", "Queijo", "Requeijão"],
    accent: "#e9b07a",
  },
  {
    ...salgado,
    title: "Mini calzone",
    subtitle: "Costela",
    eyebrow: "Salgado · costela desfiada, queijo & requeijão",
    label: "Calzone costela desfiada",
    image: BASE + "/produtos/calzone-costela.webp",
    alt: "Mini calzone de costela desfiada cortado ao meio",
    description: "Mini calzone irresistível, feito com costela desfiada bem temperada, queijo derretido e requeijão cremoso, tudo envolvido em uma massa com poucos ingredientes e muito sabor!",
    tags: ["Costela desfiada", "Queijo", "Requeijão"],
    accent: "#c98a5e",
  },
]

export default function Cardapio() {
  return (
    <DishOrbitCarousel
      dishes={dishes}
      backdrop={ACAI_BACKDROP}
      fontSrc={null}
      brand={<AcaiFlorestaLogo />}
      links={[
        { label: "Como chegar: 303 Norte, Brasília", href: MAPS_URL, icon: "pin" },
        { label: "Pedir no iFood", href: IFOOD_URL, icon: "bag" },
      ]}
      orderLabel="Pedir no iFood"
      onOrder={() => window.open(IFOOD_URL, "_blank", "noopener,noreferrer")}
    />
  )
}
