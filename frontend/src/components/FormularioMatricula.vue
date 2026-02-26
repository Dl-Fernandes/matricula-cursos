<template>
  <div class="container">
    <h1>Matrícula em Cursos</h1>

    <form @submit.prevent="enviarMatricula">

      <div class="campo">
        <label>Nome completo</label>
        <input v-model="nome" type="text" />
        <span class="erro" v-if="erros.nome">{{ erros.nome }}</span>
      </div>

      <div class="campo">
        <label>E-mail</label>
        <input v-model="email" type="email" />
        <span class="erro" v-if="erros.email">{{ erros.email }}</span>
      </div>

      <div class="campo">
        <label>Curso</label>
        <select v-model="cursoId">
          <option value="">Selecione um curso</option>
          <option v-for="curso in cursos" :key="curso.id" :value="curso.id">
            {{ curso.nome }}
          </option>
        </select>
        <span class="erro" v-if="erros.cursoId">{{ erros.cursoId }}</span>
      </div>

      <button type="submit" :disabled="carregando">
        {{ carregando ? "Enviando..." : "Realizar Matrícula" }}
      </button>

      <p class="sucesso" v-if="mensagemSucesso">
        {{ mensagemSucesso }}
      </p>

      <p class="erro" v-if="mensagemErro">
        {{ mensagemErro }}
      </p>

    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"

interface Curso {
  id: number
  nome: string
}

const nome = ref("")
const email = ref("")
const cursoId = ref<number | "">("")

const cursos = ref<Curso[]>([])

const erros = ref<any>({})
const mensagemSucesso = ref("")
const mensagemErro = ref("")
const carregando = ref(false)

onMounted(async () => {
  const resposta = await fetch("http://localhost:3000/cursos")
  cursos.value = await resposta.json()
})

function validar() {
  erros.value = {}

  if (!nome.value) erros.value.nome = "Nome é obrigatório"
  if (!email.value) erros.value.email = "E-mail é obrigatório"
  if (!cursoId.value) erros.value.cursoId = "Selecione um curso"

  return Object.keys(erros.value).length === 0
}

async function enviarMatricula() {
  mensagemSucesso.value = ""
  mensagemErro.value = ""

  if (!validar()) return

  carregando.value = true

  try {
    const resposta = await fetch("http://localhost:3000/matriculas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nome: nome.value,
        email: email.value,
        cursoId: cursoId.value
      })
    })

    const dados = await resposta.json()

    if (!resposta.ok) throw new Error(dados.mensagem)

    mensagemSucesso.value = "Matrícula realizada com sucesso!"

    // limpar formulário
    nome.value = ""
    email.value = ""
    cursoId.value = ""

  } catch (error: any) {
    mensagemErro.value = error.message
  } finally {
    carregando.value = false
  }
}
</script>

<style scoped>
.container {
  max-width: 400px;
  margin: auto;
  font-family: Arial;
}

.campo {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

button {
  padding: 10px;
  background: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}

button:disabled {
  background: gray;
}

.erro {
  color: red;
  font-size: 14px;
}

.sucesso {
  color: green;
  font-weight: bold;
  margin-top: 10px;
}
</style>