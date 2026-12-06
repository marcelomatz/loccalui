"use client"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

export default function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Compartilhar</DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Compartilhar projeto</DrawerTitle>
            <DrawerDescription>Qualquer pessoa com o link poderá visualizar.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <Button>Copiar link</Button>
            <DrawerClose render={<Button variant="outline" />}>Fechar</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
