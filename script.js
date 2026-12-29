// The Punk API that this page was built on is no longer online.
// The page tries it first and uses the sample list below if it does not answer.
const API_URL = 'https://api.punkapi.com/v2/beers'

const SAMPLE_BEERS = [
    { name: 'Golden Harvest', tagline: 'Light and crisp lager', first_brewed: '03/2015', food_pairing: ['Grilled fish'] },
    { name: 'Midnight Stout', tagline: 'Dark, with coffee and cocoa notes', first_brewed: '11/2012', food_pairing: ['Chocolate cake'] },
    { name: 'Citrus Trail IPA', tagline: 'Bright citrus and pine hops', first_brewed: '06/2017', food_pairing: ['Spicy tacos'] },
    { name: 'Amber Road', tagline: 'Malty with a caramel finish', first_brewed: '09/2014', food_pairing: ['Roast chicken'] },
    { name: 'Wheat Field', tagline: 'Cloudy wheat beer with banana notes', first_brewed: '05/2016', food_pairing: ['Soft pretzels'] },
    { name: 'River Pale Ale', tagline: 'Easy going pale ale', first_brewed: '02/2018', food_pairing: ['Cheese burger'] },
]

const container = document.getElementById('cardContainer')
const searchInput = document.getElementById('searchId')
let beers = []

function createCard(beer) {
    const card = document.createElement('div')
    card.className = 'card mx-2 my-2 beer-card'

    if (beer.image_url) {
        const image = document.createElement('img')
        image.className = 'beer-image'
        image.src = beer.image_url
        image.alt = beer.name
        card.appendChild(image)
    }

    const body = document.createElement('div')
    body.className = 'card-body'

    const title = document.createElement('h5')
    title.className = 'card-title'
    title.textContent = beer.name
    body.appendChild(title)

    const details = [
        ['Tagline', beer.tagline],
        ['First brewed', beer.first_brewed],
        ['Food pairing', beer.food_pairing?.[0]],
    ]
    details.forEach(([label, value]) => {
        const line = document.createElement('p')
        line.className = 'card-text mb-1'
        line.textContent = `${label}: ${value || 'not known'}`
        body.appendChild(line)
    })

    card.appendChild(body)
    return card
}

function render(list) {
    container.replaceChildren(...list.map(createCard))
    if (list.length === 0) container.textContent = 'No beer found with that name.'
}

searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase()
    render(beers.filter((beer) => beer.name.toLowerCase().includes(query)))
})

async function loadBeers() {
    try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error(`API answered with ${response.status}`)
        beers = await response.json()
    } catch (error) {
        beers = SAMPLE_BEERS
    }
    render(beers)
}

loadBeers()
