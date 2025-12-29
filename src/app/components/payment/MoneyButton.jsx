export default function MoneyButton({ value }) {
  return (
    <button className="bg-green-600 text-white py-3 rounded hover:bg-green-700">
      Rp {value.toLocaleString("id-ID")}
    </button>
  )
}
