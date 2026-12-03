import { useState, type FormEvent } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Btn } from "./ui";
import { useChina } from "./prototype-context";

/** Demo only: nothing is sent. On transfer, replace onSubmit with the platform lead form. */
export function ConsultDialog() {
  const { consultOpen, setConsultOpen } = useChina();
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  return (
    <Dialog open={consultOpen} onOpenChange={(o) => { setConsultOpen(o); if (!o) setDone(false); }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Обсудить закупку</DialogTitle>
          <DialogDescription>Менеджер поможет подобрать состав партии из Китая.</DialogDescription>
        </DialogHeader>
        {done ? (
          <p role="status" className="rounded-md bg-secondary p-4 font-semibold text-primary">Демонстрация: заявка не отправлена</p>
        ) : (
          <form onSubmit={submit} className="grid gap-4">
            <div className="grid gap-1.5"><Label htmlFor="c-name">Имя</Label><Input id="c-name" name="name" autoComplete="name" required /></div>
            <div className="grid gap-1.5"><Label htmlFor="c-phone">Телефон</Label><Input id="c-phone" name="phone" type="tel" autoComplete="tel" required /></div>
            <div className="grid gap-1.5"><Label htmlFor="c-comment">Комментарий</Label><Textarea id="c-comment" name="comment" rows={3} /></div>
            <Btn type="submit">Отправить</Btn>
            <p className="text-xs text-muted-foreground">Прототип: данные никуда не передаются.</p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
