import { NextResponse } from "next/server"
import PDFDocument from "pdfkit"

export async function GET() {
  const doc = new PDFDocument({ size: "A4", margin: 48 })
  const chunks: Buffer[] = []

  return new Promise<Response>((resolve, reject) => {
    doc.on("data", (chunk) => chunks.push(chunk as Buffer))
    doc.on("end", () => {
      const pdfBuffer = Buffer.concat(chunks)
      resolve(
        new NextResponse(pdfBuffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": "attachment; filename=resume.pdf",
          },
        })
      )
    })

    // Content
    doc.fontSize(22).text("Бабешин Константин", { align: "left" })
    doc.moveDown(0.5)
    doc.fontSize(12).fillColor("#888").text("Дизайнер — веб‑дизайн, брендинг, UI/UX")

    doc.moveDown(1.2)
    doc.fillColor("#000").fontSize(14).text("Краткая презентация")
    doc.moveDown(0.4)
    doc.fontSize(11).fillColor("#333").text(
      "Создаю цифровые продукты, в которых эстетика и функциональность работают вместе. Опыт: веб‑дизайн, айдентика, интерфейсы. Фокус — чистая типографика, ясная структура и внимание к деталям.",
      { align: "left" }
    )

    doc.moveDown(1)
    doc.fillColor("#000").fontSize(14).text("Основные навыки")
    doc.moveDown(0.4)
    doc.fontSize(11).fillColor("#333").list([
      "Веб‑дизайн, прототипирование, дизайн‑системы",
      "Айдентика: логотип, гайдлайны, типографика",
      "UI/UX: сценарии, паттерны, доступность",
      "Инструменты: Figma, Adobe CC, React/Next (взаимодействие с разработкой)",
    ])

    doc.moveDown(1)
    doc.fillColor("#000").fontSize(14).text("Лучшие работы")
    doc.moveDown(0.4)
    doc.fontSize(11).fillColor("#333").list([
      "Избранные проекты на сайте портфолио",
      "Коммерческие сайты и бренд‑лендинги",
      "Интерфейсы продуктов и личные эксперименты",
    ])

    doc.moveDown(1)
    doc.fillColor("#000").fontSize(14).text("Контакты")
    doc.moveDown(0.4)
    doc.fontSize(11).fillColor("#333").text("Email: hello@alexandrachen.design")
    doc.text("Сайт: localhost:3000")

    doc.end()
  })
}


