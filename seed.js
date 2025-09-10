const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // Autor 1 - Machado de Assis
  await prisma.author.create({
    data: {
      name: "Machado de Assis",
      books: {
        create: [
          { title: "Dom Casmurro" },
          { title: "Memórias Póstumas de Brás Cubas" },
          { title: "Quincas Borba" }
        ]
      }
    }
  })

  // Autor 2 - Clarice Lispector
  await prisma.author.create({
    data: {
      name: "Clarice Lispector",
      books: {
        create: [
          { title: "A Hora da Estrela" },
          { title: "Laços de Família" },
          { title: "Perto do Coração Selvagem" }
        ]
      }
    }
  })

  // Autor 3 - Jorge Amado
  await prisma.author.create({
    data: {
      name: "Jorge Amado",
      books: {
        create: [
          { title: "Capitães da Areia" },
          { title: "Gabriela, Cravo e Canela" },
          { title: "Dona Flor e Seus Dois Maridos" }
        ]
      }
    }
  })

  console.log("Autores e livros cadastrados com sucesso!")
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect()) 
