import { createFileRoute } from '@tanstack/react-router'
import CardProduto from '../components/CardProduto'
import produtos from "../../Produtos/Produtos.json"

export const Route = createFileRoute('/produtos')({
  component: RouteComponent,
})


function generateCards() {

  return produtos.map(
    produto => <CardProduto name={produto.name} image={produto.image} />
  )
}


function RouteComponent() {
  return (
  <div className='bg-base-bg p-32 pt-8 min-h-128 '>
    <h1 className='text-6xl text-base-fg m-8'>Produtos</h1>
    <div className='grid grid-cols-4 gap-4'>
      {generateCards()}
    </div>
    
  </div>

  )


}
