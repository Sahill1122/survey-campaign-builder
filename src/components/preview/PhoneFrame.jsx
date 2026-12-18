function FakeApp() {
  return (
    <div className="absolute inset-0 space-y-3 bg-gray-50 p-4 pt-10">
      <div className="h-8 w-32 rounded bg-gray-200" />
      <div className="h-32 rounded-xl bg-gray-200" />
      <div className="h-4 w-3/4 rounded bg-gray-200" />
      <div className="h-4 w-1/2 rounded bg-gray-200" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-24 rounded-xl bg-gray-200" />
        <div className="h-24 rounded-xl bg-gray-200" />
      </div>
    </div>
  )
}

export default function PhoneFrame({ children }) {
  return (
    <div className="relative h-[640px] w-[320px] max-w-full overflow-hidden rounded-[40px] border-[10px] border-gray-900 bg-white shadow-2xl">
      {/* Notch */}
      <div className="absolute left-1/2 top-0 z-20 h-5 w-28 -translate-x-1/2 rounded-b-2xl bg-gray-900" />
      <FakeApp />
      {children}
    </div>
  )
}