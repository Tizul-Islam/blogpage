import Link from "next/link"


function Logo() {
  return (
   <Link href="/" className="text-gray-300 font-blog text-xl md:text-2xl lg:text-3xl font-bold p-2">
      Blog<span className="text-primary">mordern</span>
   </Link>
  )
}

export default Logo