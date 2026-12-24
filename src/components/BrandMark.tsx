type BrandMarkProps = {
  value: string
}

export function BrandMark({ value }: BrandMarkProps) {
  const lIndex = value.indexOf('l')

  if (lIndex === -1) {
    return <span aria-hidden="true">{value}</span>
  }

  return (
    <span aria-hidden="true">
      {value.slice(0, lIndex)}
      <span className="wordmark-l">l</span>
      {value.slice(lIndex + 1)}
    </span>
  )
}
