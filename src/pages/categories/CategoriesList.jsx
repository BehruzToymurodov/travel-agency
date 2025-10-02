import { ArrowRight, MapPin, TrendingUp, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceTypes } from '../../data/regions'

const CategoriesList = () => {
	const categoryStats = {
		stay: { total: 150, avgPrice: '$25', regions: 13, popular: 'Tashkent' },
		eat: { total: 200, avgPrice: '$8', regions: 13, popular: 'Samarkand' },
		travel: { total: 100, avgPrice: '$15', regions: 13, popular: 'Bukhara' },
		experiences: { total: 80, avgPrice: '$20', regions: 13, popular: 'Khiva' },
	}

	return (
		<div className='min-h-screen bg-white dark:bg-gray-900'>
			{/* Header */}
			<div className='bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-700 py-16'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<h1 className='text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4'>
						Service Categories
					</h1>
					<p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto'>
						Browse budget-friendly services by category. From comfortable stays
						to authentic dining, reliable transport, and unique cultural
						experiences.
					</p>
				</div>
			</div>

			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				{/* Categories Grid */}
				<div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-16'>
					{serviceTypes.map(category => {
						const stats = categoryStats[category.id]
						return (
							<Link
								key={category.id}
								to={`/categories/${category.id}`}
								className='group card p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'
							>
								<div className='flex items-start space-x-6'>
									<div className='text-6xl group-hover:scale-110 transition-transform duration-300'>
										{category.icon}
									</div>
									<div className='flex-1'>
										<h2 className='text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors'>
											{category.name}
										</h2>
										<p className='text-gray-600 dark:text-gray-300 mb-4'>
											{category.description}
										</p>

										{/* Stats */}
										<div className='grid grid-cols-2 gap-4 mb-4'>
											<div className='flex items-center space-x-2'>
												<TrendingUp className='h-4 w-4 text-primary-500' />
												<div>
													<div className='text-sm font-semibold text-gray-900 dark:text-white'>
														{stats.total} Services
													</div>
													<div className='text-xs text-gray-500 dark:text-gray-400'>
														Available
													</div>
												</div>
											</div>
											<div className='flex items-center space-x-2'>
												<Users className='h-4 w-4 text-primary-500' />
												<div>
													<div className='text-sm font-semibold text-gray-900 dark:text-white'>
														{stats.avgPrice}
													</div>
													<div className='text-xs text-gray-500 dark:text-gray-400'>
														Average Price
													</div>
												</div>
											</div>
											<div className='flex items-center space-x-2'>
												<MapPin className='h-4 w-4 text-primary-500' />
												<div>
													<div className='text-sm font-semibold text-gray-900 dark:text-white'>
														{stats.regions} Regions
													</div>
													<div className='text-xs text-gray-500 dark:text-gray-400'>
														Coverage
													</div>
												</div>
											</div>
											<div className='flex items-center space-x-2'>
												<div className='w-4 h-4 bg-primary-500 rounded-full'></div>
												<div>
													<div className='text-sm font-semibold text-gray-900 dark:text-white'>
														{stats.popular}
													</div>
													<div className='text-xs text-gray-500 dark:text-gray-400'>
														Most Popular
													</div>
												</div>
											</div>
										</div>

										<div className='flex items-center justify-between'>
											<span className='text-sm text-primary-600 dark:text-primary-400 font-medium'>
												Browse {category.name.toLowerCase()}
											</span>
											<ArrowRight className='h-5 w-5 text-primary-500 group-hover:translate-x-1 transition-transform duration-200' />
										</div>
									</div>
								</div>
							</Link>
						)
					})}
				</div>

				{/* Quick Filters */}
				<div className='mb-12'>
					<h2 className='text-2xl font-bold text-gray-900 dark:text-white mb-6'>
						Quick Filters
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
						<div className='card p-6'>
							<h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>
								By Budget
							</h3>
							<div className='space-y-2'>
								<Link
									to='/categories?budget=low'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									$ Budget (Under $20)
								</Link>
								<Link
									to='/categories?budget=mid'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									$$ Mid-range ($20-50)
								</Link>
								<Link
									to='/categories?budget=high'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									$$$ Premium ($50+)
								</Link>
							</div>
						</div>

						<div className='card p-6'>
							<h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>
								By Rating
							</h3>
							<div className='space-y-2'>
								<Link
									to='/categories?rating=5'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									⭐⭐⭐⭐⭐ Excellent (4.5+)
								</Link>
								<Link
									to='/categories?rating=4'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									⭐⭐⭐⭐ Very Good (4.0+)
								</Link>
								<Link
									to='/categories?rating=3'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									⭐⭐⭐ Good (3.0+)
								</Link>
							</div>
						</div>

						<div className='card p-6'>
							<h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>
								Popular Regions
							</h3>
							<div className='space-y-2'>
								<Link
									to='/regions/tashkent'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									Tashkent City
								</Link>
								<Link
									to='/regions/samarkand'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									Samarkand Region
								</Link>
								<Link
									to='/regions/bukhara'
									className='block text-primary-600 dark:text-primary-400 hover:underline'
								>
									Bukhara Region
								</Link>
							</div>
						</div>
					</div>
				</div>

				{/* Call to Action */}
				<div className='text-center card p-8'>
					<h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-4'>
						Looking for Something Specific?
					</h3>
					<p className='text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto'>
						Use our advanced search to find exactly what you need, or contact
						our local experts for personalized recommendations.
					</p>
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						<Link to='/' className='btn-primary'>
							Advanced Search
						</Link>
						<Link to='/contact' className='btn-secondary'>
							Get Recommendations
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}

export default CategoriesList
