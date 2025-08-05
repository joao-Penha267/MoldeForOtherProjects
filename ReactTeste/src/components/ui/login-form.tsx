import { cn } from "../../lib/utils"
import { Button } from "./button"
import { Input } from "./input"
import { Label } from "./label"
import iconeZap from "../../assets/icons/iconeZap.png"


export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"form">) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Entrar</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Entre na sua conta para começar a usar.
        </p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="Insira um email válido" required />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center">
            <Label htmlFor="Senha">Senha</Label>
            <a
              href="#"
              className="ml-auto text-sm text-gray-500 underline-offset-4 hover:underline"
            >
              Esqueceu a senha?
            </a>
          </div>
          <Input id="password" type="password" required placeholder="Digite sua senha" />
        </div>
        <Button type="submit" className="w-full">
          Login
        </Button>
        <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
          <span className="relative z-10 bg-background px-2 text-muted-foreground">
            Ou continue com
          </span>
        </div>
        <Button variant="outline" className="w-full">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-whatsapp" viewBox="0 0 16 16">
  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.601 2.326zM7.994 14.004h.005c-1.547 0-3.049-.442-4.385-1.21L1.57 14l.87-3.66c-.722-1.325-1.096-2.852-1.096-4.444 0-4.368 3.559-7.925 7.925-7.925 2.148 0 4.184.832 5.701 2.349 1.517 1.516 2.348 3.552 2.348 5.702 0 4.368-3.56 7.925-7.926 7.925z"/>
</svg>
          Login com WhatsApp 
        </Button>
      </div>
      <div className="text-center text-sm">
        Não tem uma conta?{" "}
        <a href="#" className="underline underline-offset-4">
          Registre-se
        </a>
      </div>
    </form>
  )
}
