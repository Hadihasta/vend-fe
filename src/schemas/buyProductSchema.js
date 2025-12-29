import * as yup from 'yup'

export const buyProductSchema = (price, stock, totalMoney) =>
  yup.object({
    buy: yup
      .boolean()
      .test(
        'stock-check',
        'Stok habis',
        () => stock > 0
      )
      .test(
        'money-check',
        'Uang tidak cukup',
        () => totalMoney >= price
      ),
  })
