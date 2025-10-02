import { MapPin, Phone, Star } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { regions } from '../../data/regions'
import { sampleServices } from '../../data/services'

const RegionDetail = () => {
	const { regionId } = useParams()
	const region = regions.find(r => r.id === regionId)
	const services = sampleServices[regionId] || {
		stay: [],
		eat: [],
		travel: [],
		experiences: [],
	}

	if (!region) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='text-center'>
					<h1 className='text-2xl font-bold text-gray-900 dark:text-white mb-4'>
						Region Not Found
					</h1>
					<p className='text-gray-600 dark:text-gray-400'>
						The region you're looking for doesn't exist.
					</p>
				</div>
			</div>
		)
	}

	const ServiceCard = ({ service, type }) => (
		<div className='card p-6 hover:shadow-lg transition-shadow duration-300'>
			<div className='flex justify-between items-start mb-4'>
				<h3 className='text-lg font-semibold text-gray-900 dark:text-white'>
					{service.name}
				</h3>
				{service.rating && (
					<div className='flex items-center space-x-1'>
						<Star className='h-4 w-4 text-yellow-400 fill-current' />
						<span className='text-sm text-gray-600 dark:text-gray-400'>
							{service.rating}
						</span>
					</div>
				)}
			</div>

			<p className='text-gray-600 dark:text-gray-300 text-sm mb-4'>
				{service.description}
			</p>

			<div className='space-y-2 mb-4'>
				<div className='flex items-center justify-between'>
					<span className='text-sm text-gray-500 dark:text-gray-400'>
						{type === 'stay'
							? 'Price per night:'
							: type === 'eat'
							? 'Average meal:'
							: type === 'travel'
							? 'Price:'
							: 'Tour price:'}
					</span>
					<span className='font-semibold text-primary-600 dark:text-primary-400'>
						${service.price || service.avgCost} {service.currency}
					</span>
				</div>

				<div className='flex items-center justify-between'>
					<span className='text-sm text-gray-500 dark:text-gray-400'>
						Location:
					</span>
					<span className='text-sm text-gray-900 dark:text-white'>
						{service.location || service.route}
					</span>
				</div>

				{service.duration && (
					<div className='flex items-center justify-between'>
						<span className='text-sm text-gray-500 dark:text-gray-400'>
							Duration:
						</span>
						<span className='text-sm text-gray-900 dark:text-white'>
							{service.duration}
						</span>
					</div>
				)}
			</div>

			{(service.amenities || service.specialties) && (
				<div className='mb-4'>
					<div className='flex flex-wrap gap-1'>
						{(service.amenities || service.specialties || [])
							.slice(0, 3)
							.map((item, index) => (
								<span
									key={index}
									className='inline-block px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full'
								>
									{item}
								</span>
							))}
					</div>
				</div>
			)}

			<div className='flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700'>
				<div className='flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400'>
					<Phone className='h-4 w-4' />
					<span>{service.contact}</span>
				</div>
				<button className='btn-primary text-sm py-2 px-4'>Contact</button>
			</div>
		</div>
	)

	return (
		<div className='min-h-screen bg-white dark:bg-gray-900'>
			{/* Hero Section */}
			<div className='relative h-64 md:h-80 bg-gradient-to-br from-primary-400 to-primary-600 overflow-hidden'>
				<div className='absolute inset-0 bg-black/30'></div>
				<div className='relative h-full flex items-center justify-center text-white text-center'>
					<div>
						<h1 className='text-4xl md:text-5xl font-bold mb-4'>
							{region.name}
						</h1>
						<p className='text-xl md:text-2xl opacity-90'>
							{region.description}
						</p>
					</div>
				</div>
			</div>

			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				{/* Highlights */}
				<div className='mb-12'>
					<h2 className='text-2xl font-bold text-gray-900 dark:text-white mb-6'>
						Top Attractions
					</h2>
					<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
						{region.highlights.map((highlight, index) => (
							<div key={index} className='card p-4 text-center'>
								<MapPin className='h-6 w-6 text-primary-500 mx-auto mb-2' />
								<span className='text-sm text-gray-700 dark:text-gray-300'>
									{highlight}
								</span>
							</div>
						))}
					</div>
				</div>

				{/* Services Sections */}
				<div className='space-y-12'>
					{/* Stay */}
					<section>
						<div className='flex items-center space-x-3 mb-6'>
							<span className='text-3xl'>🏨</span>
							<h2 className='text-2xl font-bold text-gray-900 dark:text-white'>
								Budget Stays
							</h2>
							<span className='text-sm text-gray-500 dark:text-gray-400'>
								({services.stay.length} options)
							</span>
						</div>
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
							{services.stay.length > 0 ? (
								services.stay.map(service => (
									<ServiceCard key={service.id} service={service} type='stay' />
								))
							) : (
								<div className='col-span-full text-center py-8 text-gray-500 dark:text-gray-400'>
									No accommodations listed yet.{' '}
									<a
										href='/business'
										className='text-primary-600 hover:underline'
									>
										Add your business
									</a>
								</div>
							)}
						</div>
					</section>

					{/* Eat */}
					<section>
						<div className='flex items-center space-x-3 mb-6'>
							<span className='text-3xl'>🍲</span>
							<h2 className='text-2xl font-bold text-gray-900 dark:text-white'>
								Affordable Food
							</h2>
							<span className='text-sm text-gray-500 dark:text-gray-400'>
								({services.eat.length} options)
							</span>
						</div>
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
							{services.eat.length > 0 ? (
								services.eat.map(service => (
									<ServiceCard key={service.id} service={service} type='eat' />
								))
							) : (
								<div className='col-span-full text-center py-8 text-gray-500 dark:text-gray-400'>
									No restaurants listed yet.{' '}
									<a
										href='/business'
										className='text-primary-600 hover:underline'
									>
										Add your business
									</a>
								</div>
							)}
						</div>
					</section>

					{/* Travel */}
					<section>
						<div className='flex items-center space-x-3 mb-6'>
							<span className='text-3xl'>🚖</span>
							<h2 className='text-2xl font-bold text-gray-900 dark:text-white'>
								Transport Options
							</h2>
							<span className='text-sm text-gray-500 dark:text-gray-400'>
								({services.travel.length} options)
							</span>
						</div>
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
							{services.travel.length > 0 ? (
								services.travel.map(service => (
									<ServiceCard
										key={service.id}
										service={service}
										type='travel'
									/>
								))
							) : (
								<div className='col-span-full text-center py-8 text-gray-500 dark:text-gray-400'>
									No transport options listed yet.{' '}
									<a
										href='/business'
										className='text-primary-600 hover:underline'
									>
										Add your service
									</a>
								</div>
							)}
						</div>
					</section>

					{/* Experiences */}
					<section>
						<div className='flex items-center space-x-3 mb-6'>
							<span className='text-3xl'>🎭</span>
							<h2 className='text-2xl font-bold text-gray-900 dark:text-white'>
								Local Experiences
							</h2>
							<span className='text-sm text-gray-500 dark:text-gray-400'>
								({services.experiences.length} options)
							</span>
						</div>
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
							{services.experiences.length > 0 ? (
								services.experiences.map(service => (
									<ServiceCard
										key={service.id}
										service={service}
										type='experiences'
									/>
								))
							) : (
								<div className='col-span-full text-center py-8 text-gray-500 dark:text-gray-400'>
									No experiences listed yet.{' '}
									<a
										href='/business'
										className='text-primary-600 hover:underline'
									>
										Add your tour
									</a>
								</div>
							)}
						</div>
					</section>
				</div>
			</div>
		</div>
	)
}

export default RegionDetail
