import { Link } from 'react-router-dom'
import ProductRating from '~/components/ProductRating'
import path from '~/constants/path'
import { Product as ProductType } from '~/types/product.type'
import { formatCurrency, formatNumberToSocialStyle, generateNameId } from '~/utils/utils'

interface Props {
  product: ProductType
}

export default function Product({ product }: Props) {
  return (
    <Link to={`${path.home}${generateNameId({ name: product.name, id: product._id })}`}>
      <div className='bg-white shadow hover:translate-y-[-0.04rem] hover:shadow-sm transition-transform duration-100 overflow-hidden rounded-sm'>
        <div className='w-full pt-[100%] relative'>
          <img
            src={product.image}
            alt={product.name}
            className='absolute top-0 left-0 bg-white w-full h-full object-cover'
          />
        </div>
        <div className='p-2 overflow-hidden'>
          <div className='min-h-[2rem] line-clamp-2 text-xs'>{product.name}</div>
          <div className='flex items-center mt-3'>
            <div className='line-through max-w-[50%] text-gray-500 truncate'>
              <span className='text-sm'>{formatCurrency(product.price_before_discount)}</span>
              <span className='text-xs'>₫</span>
            </div>
            <div className='text-orange truncate ml-2'>
              <span className='text-sm'>{formatCurrency(product.price)}</span>
              <span className='text-xs'>₫</span>
            </div>
          </div>
          <div className='mt-3 flex items-center justify-between'>
            <ProductRating rating={product.rating} />
            <div className='ml-2 text-xs'>
              <span className='mr-1'>Đã bán</span>
              <span>{formatNumberToSocialStyle(product.sold)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
