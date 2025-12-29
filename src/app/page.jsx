import Image from "next/image";


export default function Home() {
  return (
    <main className=" min-h-screen  flex-row">
      <div className="bg-primaryOrange vw-40 relative p-60 ">
        <div>
              <h1 className='page_label pb-8 whitespace-nowrap'>
              {`Pembayaran`}
            </h1>
        </div>
      </div>
      <div className="bg-white vw-60 flex-row-center p-60">
        <div className=' lg:min-w-101.25  min-w-50'>
          <div>
            <h1 className='page_label pb-8 whitespace-nowrap'>
              {`Vending Machine`}
            </h1>
          </div>
          <div id='input-group'>
            {/* <LoginForm/> */}
            <Image
           src="/asset/product/fruit tea.jpg"
            alt="fanta"
            width={250}
            height={250}
            />
          </div>
          </div>
      </div>
    </main>

  );
}
