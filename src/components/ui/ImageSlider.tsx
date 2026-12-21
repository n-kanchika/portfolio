import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import { A11y, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import type { CmsImage } from '@/types'

import styles from './ImageSlider.module.css'
import { SampleOverlay } from './SampleOverlay'

type Props = {
  images: CmsImage[]
  alt: string
  /** イメージ写真のとき true。「Sample Image」を重ねる */
  sample?: boolean
}

export function ImageSlider({ images, alt, sample = false }: Props) {
  return (
    <Swiper
      modules={[Navigation, Pagination, A11y]}
      navigation
      pagination={{ clickable: true }}
      loop={images.length > 1}
      spaceBetween={16}
    >
      {images.map((image, i) => (
        <SwiperSlide key={image.url}>
          <img
            src={image.url}
            alt={`${alt}（${i + 1}/${images.length}）`}
            width={image.width}
            height={image.height}
            className={styles.image}
          />
          {sample && <SampleOverlay />}
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
