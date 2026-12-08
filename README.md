# FOP Design PC

Gerador de lupa de rotulagem frontal para importar no CorelDRAW. Abra `app/index.html` no navegador ou use o aplicativo portátil para Windows. No pacote portátil, extraia a pasta inteira e abra `FOP-Design-PC.exe`.

Informe a largura e a altura do painel em centímetros, selecione os nutrientes e a orientação e clique em **Salvar SVG**. A prévia mostra as dimensões de impressão em milímetros.

- Abaixo de 35 cm², a lupa usa o tamanho calculado para um painel de 35 cm² com a mesma seleção e orientação. Esse mínimo é uma escolha do aplicativo. Se a arte ultrapassar o painel, o aviso aparece antes de salvar.
- De 35 a 100 cm², inclusive, o tamanho acompanha a área e o corpo da fonte chega a 9 pt.
- Acima de 100 cm², o corpo varia de 9 a 15 pt. Ao atingir o teto, a lupa mantém suas dimensões físicas.
- A partir de 35 cm², a exportação fica bloqueada se a orientação selecionada exceder a largura ou a altura do painel.

A versão portátil usa Electron 40.0.0. Para atualizar uma cópia do pacote original, substitua o conteúdo de `FOP-Design-PC/resources/app` pelos arquivos de `app/`.
