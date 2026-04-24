function convertUnit() {
    const conversionType = document.getElementById('conversionType').value;
    const inputValue = parseFloat(document.getElementById('inputValue').value);
    let convertedValue = 0;

    if (isNaN(inputValue)) {
        document.getElementById('result').textContent = "Please enter a valid number.";
        return;
    }

    switch (conversionType) {
        case "feetToInche":
            convertedValue = inputValue * 12;
            document.getElementById('result').textContent = `${inputValue} Feets is equal to ${convertedValue.toFixed(2)} Inches.`;
            break;
        case "incheToFeet":
            convertedValue = inputValue / 12;
            document.getElementById('result').textContent = `${inputValue} Inches is equal to ${convertedValue.toFixed(2)} Feets.`;
            break;
        case "inchToCm":
            convertedValue = inputValue * 2.54;
            document.getElementById('result').textContent = `${inputValue} Inches is equal to ${convertedValue.toFixed(2)} centemeters.`;
            break; 
        case "cmToInch":
            convertedValue = inputValue / 2.54;
            document.getElementById('result').textContent = `${inputValue} Centemeters is equal to ${convertedValue.toFixed(2)} Inches.`;
            break;
        case "kilToMet":
            convertedValue = inputValue * 1000.0;
            document.getElementById('result').textContent = `${inputValue} Kilometers is equal to ${convertedValue.toFixed(2)} Meters.`;
            break;
        case "metToKil":
            convertedValue = inputValue / 1000.0;
            document.getElementById('result').textContent = `${inputValue} Meters is equal to ${convertedValue.toFixed(2)} Kilometers.`;
            break;        
        case "milToKil":
            convertedValue = inputValue * 1.60934;
            document.getElementById('result').textContent = `${inputValue} miles is equal to ${convertedValue.toFixed(2)} kilometers.`;
            break;
        case "kilToMil":
            convertedValue = inputValue / 1.60934;
            document.getElementById('result').textContent = `${inputValue} kilometers is equal to ${convertedValue.toFixed(2)} miles.`;
            break;
        case "poundsToKilograms":
            convertedValue = inputValue * 0.453592;
            document.getElementById('result').textContent = `${inputValue} pounds is equal to ${convertedValue.toFixed(2)} kilograms.`;
            break;
        case "kilogramsToPounds":
            convertedValue = inputValue / 0.453592;
            document.getElementById('result').textContent = `${inputValue} kilograms is equal to ${convertedValue.toFixed(2)} pounds.`;
            break;
        case "celToFahr":
            convertedValue = (inputValue * 9 / 5) + 32;
            document.getElementById('result').textContent = `${inputValue} °C is equal to ${convertedValue.toFixed(2)} °F.`;
            break;
        case "fahrToCel":
            convertedValue = (inputValue - 32) * 5 / 9;
            document.getElementById('result').textContent = `${inputValue} °F is equal to ${convertedValue.toFixed(2)} °C.`;
            break;
        default:
            document.getElementById('result').textContent = "Invalid conversion type.";
    }
}