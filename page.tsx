import { AddressForm } from "@/components/address-form"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <AddressForm />
      </div>
    </div>
  )
}
