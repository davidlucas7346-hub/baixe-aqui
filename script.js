function download() {

    const botao = document.getElementById("button-download");
    let download = true;

    botao.addEventListener("click", function () {
        // salva a cor original
        const corOriginal = botao.style.backgroundColor;

        // muda a cor
        botao.style.backgroundColor = "green";

        if (download) {
            const link = document.createElement("a");
            link.href = "os_v1.iso"; // coloque aqui o caminho do seu .iso
            link.download = "os_v1.iso";

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            download = false;
        }

        // volta à cor orindos
        setTimeout(() => {
            botao.style.backgroundColor = corOriginal || "rgb(95, 93, 93)";
            download = true;
        }, 2000);
    });
}