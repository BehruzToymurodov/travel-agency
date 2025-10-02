import { DollarSign, MapPin, Search } from 'lucide-react'
import { useState } from 'react'
import { regions, serviceTypes } from '../../data/regions'

const Hero = () => {
	const [searchQuery, setSearchQuery] = useState('')
	const [selectedRegion, setSelectedRegion] = useState('')
	const [selectedService, setSelectedService] = useState('')
	const [budgetRange, setBudgetRange] = useState('')

	const handleSearch = e => {
		e.preventDefault()
		// Handle search logic here
		console.log('Search:', {
			searchQuery,
			selectedRegion,
			selectedService,
			budgetRange,
		})
	}

	return (
		<section className='relative bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 py-20 overflow-hidden'>
			{/* Background Pattern */}
			<div className='absolute inset-0 opacity-10'>
				<div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] bg-repeat"></div>
			</div>

			<div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center mb-12'>
					<h1 className='text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6'>
						Travel Uzbekistan{' '}
						<span className='text-primary-600 dark:text-primary-400'>
							Affordably
						</span>
					</h1>
					<p className='text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto'>
						Trusted Local Services in Every Region
					</p>
					<p className='text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto'>
						Discover budget-friendly hotels, authentic restaurants, reliable
						transport, and unique experiences across all 13 regions of
						Uzbekistan
					</p>
				</div>

				{/* Search Form */}
				<div className='max-w-4xl mx-auto'>
					<form onSubmit={handleSearch} className='card p-6 md:p-8'>
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
							{/* Search Query */}
							<div className='lg:col-span-1'>
								<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
									What are you looking for?
								</label>
								<div className='relative'>
									<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400' />
									<input
										type='text'
										value={searchQuery}
										onChange={e => setSearchQuery(e.target.value)}
										placeholder='Hotels, restaurants, tours...'
										className='input-field pl-10'
									/>
								</div>
							</div>

							{/* Region */}
							<div>
								<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
									Region
								</label>
								<div className='relative'>
									<MapPin className='absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400' />
									<select
										value={selectedRegion}
										onChange={e => setSelectedRegion(e.target.value)}
										className='input-field pl-10 appearance-none'
									>
										<option value=''>All Regions</option>
										{regions.map(region => (
											<option key={region.id} value={region.id}>
												{region.name}
											</option>
										))}
									</select>
								</div>
							</div>

							{/* Service Type */}
							<div>
								<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
									Service Type
								</label>
								<select
									value={selectedService}
									onChange={e => setSelectedService(e.target.value)}
									className='input-field appearance-none'
								>
									<option value=''>All Services</option>
									{serviceTypes.map(service => (
										<option key={service.id} value={service.id}>
											{service.icon} {service.name}
										</option>
									))}
								</select>
							</div>

							{/* Budget Range */}
							<div>
								<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
									Budget Range
								</label>
								<div className='relative'>
									<DollarSign className='absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400' />
									<select
										value={budgetRange}
										onChange={e => setBudgetRange(e.target.value)}
										className='input-field pl-10 appearance-none'
									>
										<option value=''>Any Budget</option>
										<option value='budget'>$ Budget (Under $20)</option>
										<option value='mid'>$$ Mid-range ($20-50)</option>
										<option value='premium'>$$$ Premium ($50+)</option>
									</select>
								</div>
							</div>
						</div>

						<button
							type='submit'
							className='w-full btn-primary text-lg py-3 flex items-center justify-center space-x-2'
						>
							<Search className='h-5 w-5' />
							<span>Search Services</span>
						</button>
					</form>
				</div>

				{/* Quick Stats */}
				<div className='mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
					<div>
						<div className='text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2'>
							13
						</div>
						<div className='text-sm text-gray-600 dark:text-gray-400'>
							Regions Covered
						</div>
					</div>
					<div>
						<div className='text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2'>
							500+
						</div>
						<div className='text-sm text-gray-600 dark:text-gray-400'>
							Local Services
						</div>
					</div>
					<div>
						<div className='text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2'>
							50%
						</div>
						<div className='text-sm text-gray-600 dark:text-gray-400'>
							Average Savings
						</div>
					</div>
					<div>
						<div className='text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2'>
							24/7
						</div>
						<div className='text-sm text-gray-600 dark:text-gray-400'>
							Support
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Hero
