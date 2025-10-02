import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { regions } from '../../data/regions'

const RegionsList = () => {
	return (
		<div className='min-h-screen bg-white dark:bg-gray-900'>
			{/* Header */}
			<div className='bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-700 py-16'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<h1 className='text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4'>
						All Regions of Uzbekistan
					</h1>
					<p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto'>
						Discover budget-friendly services across all 13 regions. From
						ancient Silk Road cities to modern urban centers, find affordable
						accommodations, authentic food, and unique experiences.
					</p>
				</div>
			</div>

			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				{/* Featured Regions */}
				<div className='mb-12'>
					<h2 className='text-2xl font-bold text-gray-900 dark:text-white mb-8'>
						Featured Destinations
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
						{regions.slice(0, 3).map(region => (
							<Link
								key={region.id}
								to={`/regions/${region.id}`}
								className='group card overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'
							>
								<div className='h-64 bg-gradient-to-br from-primary-400 to-primary-600 relative overflow-hidden'>
									<div className='absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300'></div>
									<div className='absolute bottom-4 left-4 text-white'>
										<MapPin className='h-6 w-6 mb-2' />
										<h3 className='text-2xl font-bold'>{region.name}</h3>
									</div>
									<div className='absolute inset-0 flex items-center justify-center text-white/60 text-8xl font-light'>
										{region.name.charAt(0)}
									</div>
								</div>
								<div className='p-6'>
									<p className='text-gray-600 dark:text-gray-300 mb-4'>
										{region.description}
									</p>
									<div className='flex flex-wrap gap-2 mb-4'>
										{region.highlights.slice(0, 3).map((highlight, index) => (
											<span
												key={index}
												className='inline-block px-3 py-1 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full'
											>
												{highlight}
											</span>
										))}
									</div>
									<div className='flex items-center justify-between'>
										<span className='text-sm text-gray-500 dark:text-gray-400'>
											Explore region
										</span>
										<ArrowRight className='h-5 w-5 text-primary-500 group-hover:translate-x-1 transition-transform duration-200' />
									</div>
								</div>
							</Link>
						))}
					</div>
				</div>

				{/* All Regions Grid */}
				<div>
					<h2 className='text-2xl font-bold text-gray-900 dark:text-white mb-8'>
						All Regions
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
						{regions.map(region => (
							<Link
								key={region.id}
								to={`/regions/${region.id}`}
								className='group card p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1'
							>
								<div className='flex items-center space-x-3 mb-4'>
									<div className='w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-lg'>
										{region.name.charAt(0)}
									</div>
									<div>
										<h3 className='text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors'>
											{region.name}
										</h3>
									</div>
								</div>

								<p className='text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2'>
									{region.description}
								</p>

								<div className='flex flex-wrap gap-1 mb-4'>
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
											+{region.highlights.length - 2}
										</span>
									)}
								</div>

								<div className='flex items-center justify-between'>
									<span className='text-sm text-gray-500 dark:text-gray-400'>
										View services
									</span>
									<ArrowRight className='h-4 w-4 text-primary-500 group-hover:translate-x-1 transition-transform duration-200' />
								</div>
							</Link>
						))}
					</div>
				</div>

				{/* Call to Action */}
				<div className='mt-16 text-center card p-8'>
					<h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-4'>
						Can't Find What You're Looking For?
					</h3>
					<p className='text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto'>
						We're constantly adding new services and regions. If you're a local
						business owner, join our platform to reach budget-conscious
						travelers.
					</p>
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						<Link to='/business' className='btn-primary'>
							List Your Business
						</Link>
						<Link to='/contact' className='btn-secondary'>
							Contact Support
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}

export default RegionsList
