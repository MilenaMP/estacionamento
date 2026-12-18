interface Veiculo {
    nome: string;
    placa: string;
    entrada: Date | string;
}


(function () {
    const $ = (query: string): HTMLInputElement | null => 
        document.querySelector(query);

    function calcTempo(mil: number) {
        const min = Math.floor(mil / 60000);
        const sec = Math.floor((mil % 60000) / 1000);
        
        return `${min}m e ${sec}s`
    }

    function patio() {

        //Verificar se tem o function patio no local storage e retornar a string em objeto ou vazio []
        function ler(): Veiculo[]  {
            return localStorage.patio ? JSON.parse(localStorage.patio) : [];
        }

        //Pegar objeto de veiculos, transforma em string e salva
        function salvar(veiculos:Veiculo[]) {
            localStorage.setItem("patio", JSON.stringify(veiculos));
        }

        function adicionar(veiculo: Veiculo, salva?: boolean) {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${veiculo.nome}</td>
                <td>${veiculo.placa}</td>
                <td>${veiculo.entrada}</td>
                <td>
                    <button class="delete" data-placa="${veiculo.placa}">X</button>
                </td>
            `;

            row.querySelector(".delete")?.addEventListener("click", function(this: HTMLButtonElement) {
                const placa = this.dataset.placa;

                if(placa) {
                    remover(placa);
                }
            });

            $("#patio")?.appendChild(row);


            if(salva) salvar([...ler(), veiculo]);
        }

        function remover(placa: string) {
            const veiculo = ler().find(
                (veiculo) => veiculo.placa === placa
            );

            if(!veiculo) {
                alert("Veículo não encontrado!");
                return;
            }

            const { entrada, nome } = veiculo;

            //Quanto tempo estacionado no patio
            const dataEntrada = new Date(entrada);

            const tempo = calcTempo(
                new Date().getTime() - dataEntrada.getTime()
            );        
            
            if(!confirm(`O veiculo ${nome} permaneceu por ${tempo}. Deseja encerrar? `)) {
               return ;  
            }
               

            salvar(ler().filter((veiculo) => veiculo.placa !== placa));   

            render();
        }


        function render() {
            $("#patio")!.innerHTML = "";
            const patio = ler();

            if(patio.length) {
                patio.forEach((veiculo) => adicionar(veiculo));
            }
        }

        return { ler, adicionar, remover, salvar, render };
    }

    patio().render();

    $("#cadastrar")?.addEventListener("click", () => {
        const nome = $("#nome")?.value;
        const placa = $("#placa")?.value;

        if (!nome || !placa) {
            alert("Os campos nome e placa são obrigatórios");
            return;
        }

        patio().adicionar({ nome, placa, entrada: new Date().toISOString() }, true);
    });
})();