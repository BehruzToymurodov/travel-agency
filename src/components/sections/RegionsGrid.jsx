import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { regions } from '../../data/regions'

const RegionsGrid = () => {
	return (
		<section className='py-20 bg-white dark:bg-gray-900'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center mb-16'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4'>
						Explore All Regions
					</h2>
					<p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto'>
						From the ancient cities of Samarkand and Bukhara to the modern
						capital Tashkent, discover budget-friendly services across all 13
						regions of Uzbekistan
					</p>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
					{regions.map(region => (
						<Link
							key={region.id}
							to={`/regions/${region.id}`}
							className='group card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden'
						>
							{/* Image placeholder */}
							<div className='h-48 bg-gradient-to-br from-primary-400 to-primary-600 relative overflow-hidden'>
								<div className='absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300'></div>
								<div className='absolute bottom-4 left-4 text-white'>
									<MapPin className='h-5 w-5 mb-1' />
								</div>
								{/* Placeholder for actual image */}
								<div className='absolute inset-0 flex items-center justify-center text-white/80 text-6xl font-light'>
									{region.name.charAt(0)}
								</div>
							</div>

							<div className='p-6'>
								<h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors'>
									{region.name}
								</h3>
								<p className='text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2'>
									{region.description}
								</p>

								{/* Highlights */}
								<div className='mb-4'>
									<div className='flex flex-wrap gap-1'>
										{region.highlights.slice(0, 2).map((highlight, index) => (
											<span
												key={index}
												className='inline-block px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full'
											>
												{highlight}
											</span>
										))}
										{region.highlights.length > 2 && (
											<span className='inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full'>
												+{region.highlights.length - 2} more
											</span>
										)}
									</div>
								</div>

								<div className='flex items-center justify-between'>
									<span className='text-sm text-gray-500 dark:text-gray-400'>
										Explore region
									</span>
									<ArrowRight className='h-4 w-4 text-primary-500 group-hover:translate-x-1 transition-transform duration-200' />
								</div>
							</div>
						</Link>
					))}
				</div>

				<div className='text-center mt-12'>
					<Link
						to='/regions'
						className='btn-primary inline-flex items-center space-x-2'
					>
						<span>View All Regions</span>
						<ArrowRight className='h-5 w-5' />
					</Link>
				</div>
			</div>
		</section>
	)
}

export default RegionsGrid
