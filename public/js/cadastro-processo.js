console.log("JavaScript do cadastro carregado!")
const contatado = document.getElementById("contatado")
const grupoMotivo = document.getElementById("grupo-motivo")
const motivoSemExito = document.getElementById("motivo_sem_exito")

contatado.addEventListener("change", () => {
    const casoSemExito = contatado.value === "Caso sem êxito"

    grupoMotivo.hidden = !casoSemExito
    motivoSemExito.required = casoSemExito

    if (!casoSemExito) {
        motivoSemExito.value = ""
    }
})
