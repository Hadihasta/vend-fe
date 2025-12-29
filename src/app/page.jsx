import PaymentPanel from "./components/payment/PaymentPanel"
import ProductGrid from "./components/vending/ProductGrid"



export default function Home() {
  return (
    <main className="min-h-screen flex">
      
      {/*  payment */}
      <section className="bg-orange-500 w-[40%] p-10">
        <h1 className="text-3xl font-bold text-white mb-8">
          Pembayaran
        </h1>
        
        <PaymentPanel />

      </section>

      {/*  vending machine  */}
      <section className="bg-white w-[60%] p-10">
        <h1 className="text-3xl font-bold mb-8">
          Vending Machine
        </h1>

        <ProductGrid />
      </section>

    </main>
  )
}
