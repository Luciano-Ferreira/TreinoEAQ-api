neon
vercel pg

https://github.com/fullstackclubeducacao/bootcamp-treinos?_gl=1*1sevm8x*_ga*MjA5NzkxMzIxNC4xNzcxODkzMzI4*_ga_37GXT4VGQK*czE3NzIxNTMzMTUkbzMkZzEkdDE3NzIxNTMzMTYkajU5JGwwJGgw

https://www.figma.com/design/rm4xc1u8n70ozKSVzHZNxj/FIT.AI--Alunos-?node-id=47-1546&p=f&t=0SqdecbZglGDXJt4-0

better-auth

https://cdn.areademembros.com/files/instancia_3162/editor/2Yv0nuNHBREg6DnSqVgPYVNLoAU0l9HmCvTi7M4H.jpeg

com o banco rodando e as .env betterauthsecret e betterauthseiladasquantas e a database url
`code  npx @better-auth/cli@1.4.18 generate`

para gerar as tabelas necessarias do betterauth

``code npx prisma db push`

camada controllers faz a validação de tipos de dados e nada de regra de negócio

regra de negocio eu coloco na camada usecase/service

![alt text](image.png)

Screamin Architecture

arquitetura hexagonal

Transaction
Atomicidade
ACID

não receba userId no body ou em qualquer lugar da requisição

não coloque try catch no use case por que ele precisa estar na rota no CONTROLLER o use case só lança o controller lida com os erros, o use case só lança, n tem tem try catch

Inversão de dependencia
Injeção de dependencia
SOLID

em banco de dados, horarios salvar sempre em UTC e não com fuso horario local

opçoes de IA pra codar
![alt text](image-1.png)

mcp
context7 mcp
figma dev mode mcp
serena mcp (economia de tokens)
