import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceTypes } from '../../data/regions'

const ServicesOverview = () => {
	const serviceDetails = {
		stay: {
			count: '150+',
			avgPrice: '$15-40',
			description: 'From cozy hostels to family guesthouses',
			features: [
				'Free WiFi',
				'Breakfast included',
				'Local recommendations',
				'24/7 support',
			],
		},
		eat: {
			count: '200+',
			avgPrice: '$3-12',
			description: 'Authentic local cuisine and street food',
			features: [
				'Traditional dishes',
				'Vegetarian options',
				'Local specialties',
				'Budget-friendly',
			],
		},
		travel: {
			count: '100+',
			avgPrice: '$2-25',
			description: 'Reliable transport across all regions',
			features: ['Shared taxis', 'Train tickets', 'Bus routes', 'Car rentals'],
		},
		experiences: {
			count: '80+',
			avgPrice: '$5-30',
			description: 'Cultural tours and local experiences',
			features: [
				'Guided tours',
				'Museum visits',
				'Cultural events',
				'Photo walks',
			],
		},
	}

	return (
		<section className='py-20 bg-gray-50 dark:bg-gray-800'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center mb-16'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4'>
						Budget-Friendly Services
					</h2>
					<p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto'>
						Everything you need for an affordable adventure in Uzbekistan,
						carefully curated and verified by local experts
					</p>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
					{serviceTypes.map(service => {
						const details = serviceDetails[service.id]
						return (
							<div
								key={service.id}
								className='card p-6 text-center group hover:shadow-xl transition-all duration-300'
							>
								<div className='text-6xl mb-4 group-hover:scale-110 transition-transform duration-300'>
									{service.icon}
								</div>
								<h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-2'>
									{service.name}
								</h3>
								<p className='text-gray-600 dark:text-gray-300 text-sm mb-4'>
									{details.description}
								</p>

								<div className='mb-4'>
									<div className='flex justify-between items-center mb-2'>
										<span className='text-sm text-gray-500 dark:text-gray-400'>
											Available:
										</span>
										<span className='font-semibold text-primary-600 dark:text-primary-400'>
											{details.count}
										</span>
									</div>
									<div className='flex justify-between items-center'>
										<span className='text-sm text-gray-500 dark:text-gray-400'>
											Price range:
										</span>
										<span className='font-semibold text-primary-600 dark:text-primary-400'>
											{details.avgPrice}
										</span>
									</div>
								</div>

								<div className='mb-6'>
									<ul className='text-sm text-gray-600 dark:text-gray-300 space-y-1'>
										{details.features.map((feature, index) => (
											<li
												key={index}
												className='flex items-center justify-center'
											>
												<span className='w-1.5 h-1.5 bg-primary-500 rounded-full mr-2'></span>
												{feature}
											</li>
										))}
									</ul>
								</div>

								<Link
									to={`/categories/${service.id}`}
									className='btn-secondary w-full flex items-center justify-center space-x-2 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300'
								>
									<span>Explore {service.name}</span>
									<ArrowRight className='h-4 w-4' />
								</Link>
							</div>
						)
					})}
				</div>

				<div className='text-center mt-12'>
					<Link
						to='/categories'
						className='btn-primary inline-flex items-center space-x-2'
					>
						<span>Browse All Categories</span>
						<ArrowRight className='h-5 w-5' />
					</Link>
				</div>
			</div>
		</section>
	)
}

export default ServicesOverview
