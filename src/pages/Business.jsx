import { Check, MapPin, Star, TrendingUp, Users } from 'lucide-react'
import { useState } from 'react'

const Business = () => {
	const [activeTab, setActiveTab] = useState('register')

	const benefits = [
		{
			icon: Users,
			title: 'Reach Budget Travelers',
			description:
				'Connect with thousands of budget-conscious tourists visiting Uzbekistan',
		},
		{
			icon: TrendingUp,
			title: 'Increase Bookings',
			description:
				'Get more customers through our targeted platform for affordable services',
		},
		{
			icon: MapPin,
			title: 'Local Visibility',
			description:
				'Stand out in your region with detailed listings and customer reviews',
		},
		{
			icon: Star,
			title: 'Build Reputation',
			description:
				'Collect reviews and ratings to build trust with future customers',
		},
	]

	const pricingPlans = [
		{
			name: 'Basic',
			price: 'Free',
			period: 'forever',
			features: [
				'Basic business listing',
				'Contact information display',
				'Customer reviews',
				'Photo gallery (5 photos)',
				'Basic analytics',
			],
			cta: 'Get Started Free',
			popular: false,
		},
		{
			name: 'Premium',
			price: '$29',
			period: 'per month',
			features: [
				'Everything in Basic',
				'Featured placement',
				'Unlimited photos',
				'Priority customer support',
				'Advanced analytics',
				'Special offers promotion',
				'Social media integration',
			],
			cta: 'Start Premium Trial',
			popular: true,
		},
		{
			name: 'Enterprise',
			price: '$99',
			period: 'per month',
			features: [
				'Everything in Premium',
				'Multiple locations',
				'Custom branding',
				'API access',
				'Dedicated account manager',
				'Custom reporting',
				'Priority listing in search',
			],
			cta: 'Contact Sales',
			popular: false,
		},
	]

	const BusinessRegistrationForm = () => {
		const [formData, setFormData] = useState({
			businessName: '',
			businessType: '',
			region: '',
			address: '',
			phone: '',
			email: '',
			website: '',
			description: '',
		})

		const handleSubmit = e => {
			e.preventDefault()
			console.log('Form submitted:', formData)
			// Handle form submission
		}

		const handleChange = e => {
			setFormData({
				...formData,
				[e.target.name]: e.target.value,
			})
		}

		return (
			<form onSubmit={handleSubmit} className='space-y-6'>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Business Name *
						</label>
						<input
							type='text'
							name='businessName'
							value={formData.businessName}
							onChange={handleChange}
							required
							className='input-field'
							placeholder='Your business name'
						/>
					</div>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Business Type *
						</label>
						<select
							name='businessType'
							value={formData.businessType}
							onChange={handleChange}
							required
							className='input-field'
						>
							<option value=''>Select type</option>
							<option value='hotel'>Hotel/Hostel</option>
							<option value='restaurant'>Restaurant/Cafe</option>
							<option value='transport'>Transport Service</option>
							<option value='tour'>Tour/Experience</option>
							<option value='other'>Other</option>
						</select>
					</div>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Region *
						</label>
						<select
							name='region'
							value={formData.region}
							onChange={handleChange}
							required
							className='input-field'
						>
							<option value=''>Select region</option>
							<option value='tashkent'>Tashkent City</option>
							<option value='samarkand'>Samarkand Region</option>
							<option value='bukhara'>Bukhara Region</option>
							<option value='khiva'>Khorezm Region (Khiva)</option>
							<option value='fergana'>Fergana Region</option>
							<option value='andijan'>Andijan Region</option>
							<option value='namangan'>Namangan Region</option>
							<option value='kashkadarya'>Kashkadarya Region</option>
							<option value='surkhandarya'>Surkhandarya Region</option>
							<option value='jizzakh'>Jizzakh Region</option>
							<option value='sirdarya'>Sirdarya Region</option>
							<option value='navoi'>Navoi Region</option>
							<option value='karakalpakstan'>Karakalpakstan Republic</option>
						</select>
					</div>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Phone Number *
						</label>
						<input
							type='tel'
							name='phone'
							value={formData.phone}
							onChange={handleChange}
							required
							className='input-field'
							placeholder='+998 XX XXX XXXX'
						/>
					</div>
				</div>

				<div>
					<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
						Address *
					</label>
					<input
						type='text'
						name='address'
						value={formData.address}
						onChange={handleChange}
						required
						className='input-field'
						placeholder='Full business address'
					/>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Email *
						</label>
						<input
							type='email'
							name='email'
							value={formData.email}
							onChange={handleChange}
							required
							className='input-field'
							placeholder='business@example.com'
						/>
					</div>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Website (Optional)
						</label>
						<input
							type='url'
							name='website'
							value={formData.website}
							onChange={handleChange}
							className='input-field'
							placeholder='https://yourwebsite.com'
						/>
					</div>
				</div>

				<div>
					<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
						Business Description *
					</label>
					<textarea
						name='description'
						value={formData.description}
						onChange={handleChange}
						required
						rows={4}
						className='input-field'
						placeholder='Describe your business, services, and what makes you special...'
					/>
				</div>

				<button type='submit' className='w-full btn-primary'>
					Register Business
				</button>
			</form>
		)
	}

	return (
		<div className='min-h-screen bg-white dark:bg-gray-900'>
			{/* Header */}
			<div className='bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-700 py-16'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<h1 className='text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4'>
						Grow Your Business
					</h1>
					<p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto'>
						Join UzbekTravel and connect with budget-conscious travelers from
						around the world. Increase your visibility and bookings with our
						targeted platform.
					</p>
				</div>
			</div>

			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				{/* Benefits Section */}
				<div className='mb-16'>
					<h2 className='text-3xl font-bold text-gray-900 dark:text-white text-center mb-12'>
						Why Choose UzbekTravel?
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
						{benefits.map((benefit, index) => (
							<div key={index} className='card p-6 text-center'>
								<benefit.icon className='h-12 w-12 text-primary-500 mx-auto mb-4' />
								<h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-2'>
									{benefit.title}
								</h3>
								<p className='text-gray-600 dark:text-gray-300 text-sm'>
									{benefit.description}
								</p>
							</div>
						))}
					</div>
				</div>

				{/* Tab Navigation */}
				<div className='flex justify-center mb-8'>
					<div className='flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1'>
						<button
							onClick={() => setActiveTab('register')}
							className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
								activeTab === 'register'
									? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
									: 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
							}`}
						>
							Register Business
						</button>
						<button
							onClick={() => setActiveTab('pricing')}
							className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
								activeTab === 'pricing'
									? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
									: 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
							}`}
						>
							Pricing Plans
						</button>
					</div>
				</div>

				{/* Tab Content */}
				{activeTab === 'register' && (
					<div className='max-w-2xl mx-auto'>
						<div className='card p-8'>
							<h2 className='text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center'>
								Register Your Business
							</h2>
							<BusinessRegistrationForm />
						</div>
					</div>
				)}

				{activeTab === 'pricing' && (
					<div>
						<h2 className='text-3xl font-bold text-gray-900 dark:text-white text-center mb-12'>
							Choose Your Plan
						</h2>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto'>
							{pricingPlans.map((plan, index) => (
								<div
									key={index}
									className={`card p-8 relative ${
										plan.popular
											? 'ring-2 ring-primary-500 transform scale-105'
											: ''
									}`}
								>
									{plan.popular && (
										<div className='absolute -top-3 left-1/2 transform -translate-x-1/2'>
											<span className='bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium'>
												Most Popular
											</span>
										</div>
									)}

									<div className='text-center mb-8'>
										<h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-2'>
											{plan.name}
										</h3>
										<div className='mb-4'>
											<span className='text-4xl font-bold text-primary-600 dark:text-primary-400'>
												{plan.price}
											</span>
											<span className='text-gray-600 dark:text-gray-400 ml-2'>
												{plan.period}
											</span>
										</div>
									</div>

									<ul className='space-y-3 mb-8'>
										{plan.features.map((feature, featureIndex) => (
											<li
												key={featureIndex}
												className='flex items-start space-x-3'
											>
												<Check className='h-5 w-5 text-green-500 flex-shrink-0 mt-0.5' />
												<span className='text-gray-700 dark:text-gray-300'>
													{feature}
												</span>
											</li>
										))}
									</ul>

									<button
										className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
											plan.popular
												? 'bg-primary-500 hover:bg-primary-600 text-white'
												: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
										}`}
									>
										{plan.cta}
									</button>
								</div>
							))}
						</div>
					</div>
				)}

				{/* Success Stories */}
				<div className='mt-16'>
					<h2 className='text-3xl font-bold text-gray-900 dark:text-white text-center mb-12'>
						Success Stories
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
						<div className='card p-6'>
							<div className='flex items-center space-x-4 mb-4'>
								<div className='w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold'>
									A
								</div>
								<div>
									<h3 className='font-semibold text-gray-900 dark:text-white'>
										Aziz's Guesthouse
									</h3>
									<p className='text-sm text-gray-600 dark:text-gray-400'>
										Samarkand
									</p>
								</div>
							</div>
							<p className='text-gray-700 dark:text-gray-300 mb-4'>
								"Since joining UzbekTravel, our bookings increased by 300%. The
								platform really helps us reach budget travelers who appreciate
								authentic local experiences."
							</p>
							<div className='flex items-center space-x-2'>
								<Star className='h-4 w-4 text-yellow-400 fill-current' />
								<span className='text-sm text-gray-600 dark:text-gray-400'>
									4.8 rating • 150+ reviews
								</span>
							</div>
						</div>

						<div className='card p-6'>
							<div className='flex items-center space-x-4 mb-4'>
								<div className='w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold'>
									M
								</div>
								<div>
									<h3 className='font-semibold text-gray-900 dark:text-white'>
										Madina's Kitchen
									</h3>
									<p className='text-sm text-gray-600 dark:text-gray-400'>
										Bukhara
									</p>
								</div>
							</div>
							<p className='text-gray-700 dark:text-gray-300 mb-4'>
								"UzbekTravel brought so many international visitors to try our
								traditional plov. It's amazing how the platform connects us with
								travelers looking for authentic food experiences."
							</p>
							<div className='flex items-center space-x-2'>
								<Star className='h-4 w-4 text-yellow-400 fill-current' />
								<span className='text-sm text-gray-600 dark:text-gray-400'>
									4.9 rating • 200+ reviews
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Business
