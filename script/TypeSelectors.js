
function parse(string) {
    const data = {
        identifier: "",
        fields: []
    }

    string = string.replaceAll("\n", "")

    const match = string.match(/^data\s+(\w+)\s*=\s*\w+\s*\{([^}]*)\}$/)

    data.identifier = match[1]
    const fields = match[2].split(",").map(e => e.trim())

    fields.forEach(f => {
        const s = f.split(/\s*::\s*/)

        data.fields.push(
            {
                identifier: s[0],
                type: s[1]
            }
        )
    });
    
    return data
}

function assembleSelectors(data) {
    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function uncapitalize(str) {
        return str.charAt(0).toLowerCase() + str.slice(1);
    }

    let string = ""

    const typeIdentifier = data.identifier
    const fieldAmount = data.fields.length

    data.fields.forEach((f, i) => {
        const funcName = uncapitalize(typeIdentifier) + capitalize(f.identifier)
        const fieldString = "_ ".repeat(i) + f.identifier + " _".repeat(fieldAmount - i - 1)

        string += `\n\n${funcName} :: ${typeIdentifier} -> ${f.type}\n${funcName} (${fieldString}) = ${f.identifier}`
    })

    return string.slice(2)
}

function convert() {
    const input = document.body.querySelector("textarea.box")
    const output = document.body.querySelector("div.box pre")

    const result = assembleSelectors(parse(input.value))

    output.textContent = result

    navigator.clipboard.writeText(result)

    alert("Copied!")
}

