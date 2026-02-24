const nameInput = document.querySelector('#name')
const priceInput = document.querySelector('#price')
const categorySelect = document.querySelector('#category')
const addBtn = document.querySelector('.add-new-section__btn')
const subscriptionsSection = document.querySelector('.subscriptions-section')
const subscriptionTemp = document.querySelector('.subscription-temp')
const totalprice = document.querySelector('.overview-section__price')

const subscriptionsCost = [0]

const addNewsubscription = () => {
	const subscription = subscriptionTemp.content.cloneNode(true)
	const subscriptionIcon = subscription.querySelector('.subscriptions-section__subscription-icon')
	const subscriptionName = subscription.querySelector('.subscriptions-section__name')
	const subscriptionprice = subscription.querySelector('.subscriptions-section__price')
	const subscriptionDeleteBtn = subscription.querySelector('.subscriptions-section__subscription-delete-btn')
	subscriptionName.textContent = nameInput.value
	switch (categorySelect.value) {
		case '1':
			subscriptionIcon.classList.add('fa-solid')
			subscriptionIcon.classList.add('fa-music')
			break
		case '2':
			subscriptionIcon.classList.add('fa-solid')
			subscriptionIcon.classList.add('fa-video')
			break
		case '3':
			subscriptionIcon.classList.add('fa-solid')
			subscriptionIcon.classList.add('fa-futbol')
			break
		case '4':
			subscriptionIcon.classList.add('fa-solid')
			subscriptionIcon.classList.add('fa-layer-group')
			break
	}
	subscriptionprice.textContent = priceInput.value + 'zł'
	subscriptionsCost.push(parseFloat(priceInput.value))
	subscriptionDeleteBtn.addEventListener('click', removeSubscription)
	subscriptionsSection.append(subscription)
	calculateTotalprice()
	clearForms()
}

const removeSubscription = e => {
	const subscriptionToDelete = e.target.closest('.subscriptions-section__subscription')
	const price = subscriptionToDelete.querySelector('.subscriptions-section__price')
	subscriptionsCost.push(parseFloat(-price.textContent.slice(0, -2)))
	subscriptionToDelete.remove()
	calculateTotalprice()
}

const checkForms = () => {
	if (nameInput.value !== '' && priceInput.value !== '' && categorySelect.value !== '0') {
		addNewsubscription()
	} else {
		if (nameInput.value === '') {
			nameInput.classList.add('add-new-section__error')
		}
		if (priceInput.value === '') {
			priceInput.classList.add('add-new-section__error')
		}
		if (categorySelect.value === '0') {
			categorySelect.classList.add('add-new-section__error')
		}
	}
}

const clearForms = () => {
	nameInput.value = ''
	priceInput.value = ''
	categorySelect.value = '0'
}

const calculateTotalprice = () => {
	totalprice.textContent = subscriptionsCost.reduce((a, b) => a + b) + 'zł'
}

calculateTotalprice()

addBtn.addEventListener('click', checkForms)
