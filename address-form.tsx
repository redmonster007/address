"use client"

import { useState, useEffect } from "react"
import { ChevronDown, Check, AlertTriangle, Upload, X } from "lucide-react"

type AnimationStep =
  | "idle"
  | "typing"
  | "warning"
  | "corrected"
  | "verified"
  | "confirmation"
  | "document-verification"
  | "uploading"
  | "ai-reviewing"
  | "final-verified"

export function AddressForm() {
  const [step, setStep] = useState<AnimationStep>("idle")
  const [streetAddress, setStreetAddress] = useState("")
  const [typingIndex, setTypingIndex] = useState(0)
  const targetText = "123 Main Str"
  const [apartmentSuite, setApartmentSuite] = useState("")
  const [city, setCity] = useState("San Francisco")
  const [state, setState] = useState("CA")
  const [zipCode, setZipCode] = useState("94105")
  const [showTooltip, setShowTooltip] = useState(false)
  const [showVerified, setShowVerified] = useState(false)
  const [isFormValid, setIsFormValid] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [showDocumentVerification, setShowDocumentVerification] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const suggestedAddress = "123 Main Street Apt 4B"

  useEffect(() => {
    if (step === "idle" && typingIndex < targetText.length) {
      const timer = setTimeout(() => {
        setStreetAddress(targetText.slice(0, typingIndex + 1))
        setTypingIndex(typingIndex + 1)
        if (typingIndex + 1 === targetText.length) {
          setStep("typing")
        }
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [typingIndex, step, targetText])

  useEffect(() => {
    if (step === "typing") {
      const timer = setTimeout(() => {
        setStep("warning")
        setShowTooltip(true)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [step])

  useEffect(() => {
    setIsFormValid(showVerified && city && state && zipCode)
  }, [showVerified, city, state, zipCode])

  const handleAcceptClick = async () => {
    setStep("corrected")
    setShowTooltip(false)

    setStreetAddress("123 Main Street")
    setApartmentSuite("Apt 4B")

    setTimeout(() => {
      setStep("confirmation")
      setShowConfirmation(true)
    }, 300)
  }

  const handleConfirmEnteredAddress = () => {
    setShowConfirmation(false)
    setStep("document-verification")
    setShowDocumentVerification(true)
  }

  const handleConfirmIRSAddress = () => {
    setShowConfirmation(false)
    setStreetAddress("1209 Orange St")
    setApartmentSuite("")
    setCity("Wilmington")
    setState("DE")
    setZipCode("19801")
    setStep("verified")
    setShowVerified(true)
  }

  const handleUploadClick = () => {
    setStep("uploading")
    setUploadProgress(0)

    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setStep("ai-reviewing")

          setTimeout(() => {
            setStep("final-verified")

            setTimeout(() => {
              setShowDocumentVerification(false)
              setStep("verified")
              setShowVerified(true)
              setIsFormValid(true)
            }, 1500)
          }, 2000)

          return 100
        }
        return prev + 10
      })
    }, 150)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 max-w-4xl mx-auto relative">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-medium text-gray-900 mb-3">Company address</h1>
        <h2 className="text-lg text-gray-700 mb-3">Enter your business's operating address</h2>
        <p className="text-gray-600 mb-2 text-sm">
          Please enter where your business operates or receives official mail.{" "}
          <button className="text-blue-600 hover:text-blue-700 font-medium">Learn more</button>
        </p>
      </div>

      {/* Info callouts */}
      <div className="space-y-2 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
            <Check className="w-2.5 h-2.5 text-green-600" />
          </div>
          <p className="text-gray-700 text-sm">A registered agent's address is also acceptable as a legal address.</p>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-4 h-4 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
            <AlertTriangle className="w-2.5 h-2.5 text-amber-600" />
          </div>
          <p className="text-gray-700 text-sm">
            We can't accept a P.O. box, virtual address, or a mail center for your legal address.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="space-y-4">
        {/* Country */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Country or territory</label>
          <div className="relative">
            <select className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none text-sm">
              <option>United States</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Street Address */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Street address</label>
          <div className="relative">
            <input
              type="text"
              value={streetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
              className={`w-full px-3 py-2.5 border rounded-md focus:outline-none focus:ring-2 transition-all duration-200 text-sm ${
                step === "warning"
                  ? "border-amber-300 focus:ring-amber-500"
                  : step === "verified"
                    ? "border-green-300 focus:ring-green-500"
                    : "border-gray-300 focus:ring-blue-500 focus:border-transparent"
              }`}
              placeholder="Enter street address"
            />

            {showVerified && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2 animate-in fade-in duration-300">
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-xs text-green-600 font-medium">Verified business address</span>
              </div>
            )}
          </div>

          {showTooltip && (
            <div className="absolute top-full left-0 right-0 mt-1 animate-in slide-in-from-top-2 duration-200 z-10">
              <div className="bg-amber-50 border border-amber-200 rounded-md p-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-amber-800 mb-2">
                      This address couldn't be verified. Try: <span className="font-medium">{suggestedAddress}</span>
                    </p>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={handleAcceptClick}
                        className="text-sm text-amber-700 hover:text-amber-800 font-medium underline transition-colors"
                      >
                        Accept
                      </button>
                      <button className="text-sm text-amber-700 hover:text-amber-800 font-medium underline transition-colors">
                        Learn more
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Apartment/Suite */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Apartment, suite, or floor (optional)</label>
          <input
            type="text"
            value={apartmentSuite}
            onChange={(e) => setApartmentSuite(e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            placeholder="Enter apartment, suite, or floor"
          />
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            placeholder="Enter city"
          />
        </div>

        {/* State and ZIP */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
            <div className="relative">
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none text-sm"
              >
                <option value="">Select state</option>
                <option value="CA">California</option>
                <option value="NY">New York</option>
                <option value="TX">Texas</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ZIP code</label>
            <input
              type="text"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="Enter ZIP code"
            />
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div
          className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.1)" }}
        >
          <div
            className="bg-white rounded-xl shadow-2xl border-3 border-transparent p-8 max-w-lg mx-4 animate-in fade-in zoom-in-95 duration-200 relative"
            style={{
              background:
                "linear-gradient(white, white) padding-box, linear-gradient(135deg, #f59e0b, #d97706, #f59e0b) border-box",
              boxShadow: "0 0 28px rgba(245, 158, 11, 0.35), 0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <button
              onClick={() => setShowConfirmation(false)}
              className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                We found a different address on your registration file
              </h3>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-base font-medium text-blue-900">1209 Orange St, Wilmington, DE</p>
                <p className="text-sm text-blue-700 mt-1">(This is the IRS-registered address on your SS-4 form)</p>
              </div>
              <p className="text-base text-gray-800 font-medium">
                Which address best reflects where your business currently operates?
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleConfirmEnteredAddress}
                className="w-full p-5 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 text-left group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 text-base">123 Main Street Apt 4B, San Francisco, CA</p>
                    <p className="text-sm text-gray-600 mt-1">(What you just entered)</p>
                  </div>
                  <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0 mt-1 group-hover:border-blue-400 transition-colors"></div>
                </div>
              </button>

              <button
                onClick={handleConfirmIRSAddress}
                className="w-full p-5 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 text-left group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 text-base">1209 Orange St, Wilmington, DE</p>
                    <p className="text-sm text-gray-600 mt-1">(From IRS file)</p>
                  </div>
                  <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0 mt-1 group-hover:border-blue-400 transition-colors"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document Verification Modal */}
      {showDocumentVerification && (
        <div
          className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.1)" }}
        >
          <div
            className="bg-white rounded-xl shadow-2xl border-3 border-transparent p-8 w-full max-w-2xl mx-4 animate-in fade-in zoom-in-95 duration-200 relative"
            style={{
              background:
                "linear-gradient(white, white) padding-box, linear-gradient(135deg, #f59e0b, #d97706, #f59e0b) border-box",
              boxShadow: "0 0 20px rgba(245, 158, 11, 0.5), 0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <button
              onClick={() => setShowDocumentVerification(false)}
              className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {step === "document-verification" && (
              <div className="text-center mb-8">
                <h3 className="text-sm font-semibold text-gray-900 mb-6 leading-relaxed">
                  To verify this address, please upload a utility bill, lease, or business registration showing{" "}
                  <span style={{ color: "#f97316" }}>123 Main Street Apt 4B, San Francisco, California, 94105</span>.
                </h3>
              </div>
            )}

            {step === "uploading" || step === "ai-reviewing" ? (
              <div className="space-y-8 py-4">
                {step === "ai-reviewing" && (
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      AI Agent is reviewing your utility bills
                    </h3>
                  </div>
                )}

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>

                {step === "uploading" && (
                  <div className="text-center py-8">
                    <p className="text-lg text-gray-600">Uploading document...</p>
                  </div>
                )}

                {step === "ai-reviewing" && (
                  <div className="text-center py-4">
                    <div className="inline-flex items-center gap-2 text-blue-600 mb-6">
                      <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      <span className="font-medium">AI reviewing your utility bills</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900">
                      We detected{" "}
                      <span style={{ color: "#f97316" }}>123 Main Street Apt 4B, San Francisco, California, 94105</span>{" "}
                      on your utility bills
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div
                onClick={handleUploadClick}
                className="border-2 border-dashed border-blue-400 rounded-lg p-12 text-center hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 cursor-pointer group"
              >
                <Upload className="w-12 h-12 text-blue-500 mx-auto mb-4 group-hover:text-blue-600 transition-colors" />
                <p className="text-xl font-medium text-blue-600 mb-3 group-hover:text-blue-700 transition-colors">
                  Click to upload documents
                </p>
                <p className="text-base text-gray-500">Drag and drop or click to select files</p>
              </div>
            )}
          </div>
        </div>
      )}

      {step === "final-verified" && (
        <div
          className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.1)" }}
        >
          <div
            className="bg-white rounded-xl shadow-2xl border-3 border-transparent p-8 w-full max-w-2xl mx-4 animate-in fade-in zoom-in-95 duration-200 relative"
            style={{
              background:
                "linear-gradient(white, white) padding-box, linear-gradient(135deg, #10b981, #059669, #10b981) border-box",
              boxShadow: "0 0 20px rgba(16, 185, 129, 0.5), 0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <div className="text-center animate-in fade-in zoom-in-95 duration-500 py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Address verified! you are all set</h3>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-200">
        <button
          className={`px-6 py-2.5 rounded-md font-medium transition-all duration-300 text-sm ${
            isFormValid
              ? "bg-blue-600 text-white hover:bg-blue-700 animate-pulse"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
          disabled={!isFormValid}
        >
          Next
        </button>
      </div>
    </div>
  )
}
