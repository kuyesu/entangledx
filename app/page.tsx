"use client"

import type React from "react"

import { useState, useTransition } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import UniverseBackground from "@/components/universe-background"
import EntangledXLogo from "@/components/entangledx-logo"
import { submitContactForm } from "./actions"

export default function LandingPage() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [isPending, startTransition] = useTransition()
  const [showContactForm, setShowContactForm] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("email", email)
    formData.append("message", message)

    startTransition(async () => {
      const result = await submitContactForm(formData)

      if (result.success) {
        toast({
          title: "Message received!",
          description: result.message,
        })
        setEmail("")
        setMessage("")
        setShowContactForm(false)
      } else {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        })
      }
    })
  }

  return (
    <div
      className="relative flex h-screen overflow-hidden bg-transparent text-white"
      style={{ background: "transparent" }}
    >
      <UniverseBackground />

      <div className="container relative z-10 mx-auto flex h-full flex-col justify-between px-4 py-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex items-center gap-3 relative z-20"
        >
          <EntangledXLogo className="h-10 w-10 md:h-12 md:w-12" animated />
          <span className="text-xl font-bold md:text-2xl tracking-tight">EntangledX</span>
        </motion.div>

        <main className="flex flex-1 flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-3xl text-center relative z-20"
          >
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tighter sm:text-5xl md:text-6xl">
              <span className="block mb-2">Africa's First</span>
              <span>
                <span className="text-[#4CAF50]">Quantum </span>
                <span className="text-white">Computing </span>
                <span className="text-[#F44336]">Startup</span>
              </span>
            </h1>

            <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44 md:h-52 md:w-52 z-20">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                }}
                className="absolute inset-0"
              >
                <EntangledXLogo className="h-full w-full" animated />
              </motion.div>

              <motion.div
                className="absolute inset-0 -z-10 rounded-full"
                animate={{
                  boxShadow: [
                    "0 0 30px 15px rgba(76, 175, 80, 0.3)",
                    "0 0 40px 20px rgba(244, 67, 54, 0.3)",
                    "0 0 30px 15px rgba(76, 175, 80, 0.3)",
                  ],
                }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="space-y-6"
            >
              <p className="mx-auto max-w-2xl text-base text-gray-300 md:text-lg">
                Building knowledge, and connecting experts to ensure Africa leads in
                quantum research.
              </p>

              <div className="mx-auto max-w-md rounded-lg border border-white/10 bg-black/30 p-3 backdrop-blur-md z-20 relative">
                <p className="text-center text-sm font-medium text-white">
                  <span className="text-[#F44336] mr-1">⚠</span> We are currently under development. Please check back
                  later.
                </p>
              </div>

              <div className="flex items-center justify-center relative z-20">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    className="group bg-[#4CAF50] px-6 py-5 text-base hover:bg-[#3d8b40]"
                    onClick={() => setShowContactForm(true)}
                  >
                    <span className="flex items-center gap-2">
                      Connect With Us
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </main>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center text-xs text-gray-500 relative z-20"
        >
          <p>© {new Date().getFullYear()} EntangledX | Africa's first quantum computing startup</p>
        </motion.footer>
      </div>

      <AnimatePresence>
        {showContactForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContactForm(false)}
            />

            <motion.div
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-6 shadow-2xl backdrop-blur-xl"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              style={{
                boxShadow: "0 10px 40px -10px rgba(76, 175, 80, 0.4), 0 10px 40px -10px rgba(244, 67, 54, 0.4)",
              }}
            >
              <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-[#4CAF50]/20 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-[#F44336]/20 blur-3xl" />

              <div className="relative">
                <button
                  onClick={() => setShowContactForm(false)}
                  className="absolute -right-2 -top-2 rounded-full bg-black/50 p-1 text-white/80 backdrop-blur-md transition-colors hover:bg-black/70 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="mb-6 flex items-center justify-center">
                  <EntangledXLogo className="h-12 w-12 mr-3" />
                  <h2 className="text-2xl font-bold tracking-tight">Stay Connected</h2>
                </div>

                <p className="mb-6 text-center text-sm text-gray-300">
                  We're currently under development. Leave your details to get notified when we launch.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-200">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="border-white/10 bg-white/5 text-white backdrop-blur-sm placeholder:text-gray-400 focus:border-[#4CAF50]/50 focus:ring-[#4CAF50]/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-200">
                      Message (Optional)
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us what you're interested in..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="min-h-[100px] border-white/10 bg-white/5 text-white backdrop-blur-sm placeholder:text-gray-400 focus:border-[#4CAF50]/50 focus:ring-[#4CAF50]/30"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-[#F44336] text-[#F44336] hover:bg-[#F44336]/10"
                      onClick={() => setShowContactForm(false)}
                      disabled={isPending}
                    >
                      Cancel
                    </Button>

                    <Button type="submit" className="w-full bg-[#4CAF50] hover:bg-[#3d8b40]" disabled={isPending}>
                      {isPending ? (
                        <span className="flex items-center gap-2">
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send <Send className="h-4 w-4" />
                        </span>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster />
    </div>
  )
}

