const selectElement = document.getElementById('select-option');
const getColorBtn = document.getElementById('get-btn');
const colorSelect = document.getElementById('color-select');
const containerHexValue = document.getElementById('container-hex-value')
const container1 = document.getElementById('container-1')
const container2 = document.getElementById('container-2')
const container3 = document.getElementById('container-3')
const container4 = document.getElementById('container-4')
const container5 = document.getElementById('container-5')
const container = document.getElementById('container')

getColorBtn.addEventListener('click', () => {
    const selectedOptionValue = selectElement.value; 
    const selectedColor = colorSelect.value.slice(1)

    const url = `https://www.thecolorapi.com/scheme?mode=${selectedOptionValue}&hex=${selectedColor}`; 

    console.log("Seçilen Mod:", selectedOptionValue);
    console.log(selectedColor);

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const hexValue = []
            let hexHtml = " "
            for (let i = 0; i < data.colors.length; i++){
                hexValue.push(data.colors[i])
                hexHtml += `
                    <div class="hex-value-${i + 1}" id="hex-value-${i + 1}">
                    ${hexValue[i].hex.value}
                    </div>
                `
            console.log(hexValue[i].hex.value)
            }
            container1.style.backgroundColor = hexValue[0].hex.value
            container2.style.backgroundColor = hexValue[1].hex.value
            container3.style.backgroundColor = hexValue[2].hex.value
            container4.style.backgroundColor = hexValue[3].hex.value
            container5.style.backgroundColor = hexValue[4].hex.value
            containerHexValue.innerHTML = hexHtml
            console.log(hexValue)
        });
});