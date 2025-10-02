import {
	AlertTriangle,
	ChevronDown,
	ChevronUp,
	DollarSign,
	Info,
	Phone,
	Shield,
	Wifi,
} from 'lucide-react'
import { useState } from 'react'
import BudgetCalculator from '../components/ui/BudgetCalculator'
import { practicalInfo } from '../data/services'

const PracticalInfo = () => {
	const [expandedSections, setExpandedSections] = useState({})

	const toggleSection = sectionId => {
		setExpandedSections(prev => ({
			...prev,
			[sectionId]: !prev[sectionId],
		}))
	}

	const sectionIcons = {
		currency: DollarSign,
		internet: Wifi,
		etiquette: Info,
		safety: Shield,
		scams: AlertTriangle,
	}

	const sectionColors = {
		currency: 'text-green-500',
		internet: 'text-blue-500',
		etiquette: 'text-purple-500',
		safety: 'text-emerald-500',
		scams: 'text-red-500',
	}

	return (
		<div className='min-h-screen bg-white dark:bg-gray-900'>
			{/* Header */}
			<div className='bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-700 py-16'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<h1 className='text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4'>
						Practical Information
					</h1>
					<p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto'>
						Everything you need to know for a smooth and budget-friendly trip to
						Uzbekistan. From currency exchange to cultural etiquette and safety
						tips.
					</p>
				</div>
			</div>

			<div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				{/* Quick Tips */}
				<div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-12'>
					<div className='card p-6 text-center'>
						<DollarSign className='h-8 w-8 text-green-500 mx-auto mb-3' />
						<h3 className='font-semibold text-gray-900 dark:text-white mb-2'>
							Budget Friendly
						</h3>
						<p className='text-sm text-gray-600 dark:text-gray-300'>
							Uzbekistan offers excellent value for money with affordable food,
							transport, and accommodation.
						</p>
					</div>
					<div className='card p-6 text-center'>
						<Shield className='h-8 w-8 text-emerald-500 mx-auto mb-3' />
						<h3 className='font-semibold text-gray-900 dark:text-white mb-2'>
							Very Safe
						</h3>
						<p className='text-sm text-gray-600 dark:text-gray-300'>
							Uzbekistan is one of the safest countries in Central Asia for
							tourists.
						</p>
					</div>
					<div className='card p-6 text-center'>
						<Info className='h-8 w-8 text-blue-500 mx-auto mb-3' />
						<h3 className='font-semibold text-gray-900 dark:text-white mb-2'>
							Visa Free
						</h3>
						<p className='text-sm text-gray-600 dark:text-gray-300'>
							Many countries enjoy visa-free travel to Uzbekistan for up to 30
							days.
						</p>
					</div>
				</div>

				{/* Detailed Information Sections */}
				<div className='space-y-4'>
					{Object.entries(practicalInfo).map(([sectionId, section]) => {
						const Icon = sectionIcons[sectionId]
						const iconColor = sectionColors[sectionId]
						const isExpanded = expandedSections[sectionId]

						return (
							<div key={sectionId} className='card overflow-hidden'>
								<button
									onClick={() => toggleSection(sectionId)}
									className='w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200'
								>
									<div className='flex items-center space-x-4'>
										<Icon className={`h-6 w-6 ${iconColor}`} />
										<h2 className='text-xl font-semibold text-gray-900 dark:text-white'>
											{section.title}
										</h2>
									</div>
									{isExpanded ? (
										<ChevronUp className='h-5 w-5 text-gray-500' />
									) : (
										<ChevronDown className='h-5 w-5 text-gray-500' />
									)}
								</button>

								{isExpanded && (
									<div className='px-6 pb-6 border-t border-gray-200 dark:border-gray-700'>
										<div className='pt-4'>
											<ul className='space-y-3'>
												{section.content.map((item, index) => (
													<li
														key={index}
														className='flex items-start space-x-3'
													>
														<div className='w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0'></div>
														<span className='text-gray-700 dark:text-gray-300'>
															{item}
														</span>
													</li>
												))}
											</ul>
										</div>
									</div>
								)}
							</div>
						)
					})}
				</div>

				{/* Emergency Contacts */}
				<div className='mt-12 card p-6'>
					<div className='flex items-center space-x-3 mb-4'>
						<Phone className='h-6 w-6 text-red-500' />
						<h2 className='text-xl font-semibold text-gray-900 dark:text-white'>
							Emergency Contacts
						</h2>
					</div>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<div>
							<h3 className='font-medium text-gray-900 dark:text-white mb-2'>
								Emergency Services
							</h3>
							<ul className='space-y-1 text-sm text-gray-600 dark:text-gray-300'>
								<li>
									Emergency (All services): <strong>112</strong>
								</li>
								<li>
									Police: <strong>102</strong>
								</li>
								<li>
									Fire Department: <strong>101</strong>
								</li>
								<li>
									Medical Emergency: <strong>103</strong>
								</li>
							</ul>
						</div>
						<div>
							<h3 className='font-medium text-gray-900 dark:text-white mb-2'>
								Tourist Support
							</h3>
							<ul className='space-y-1 text-sm text-gray-600 dark:text-gray-300'>
								<li>
									Tourist Hotline: <strong>+998 71 123 4567</strong>
								</li>
								<li>
									UzbekTravel Support: <strong>+998 71 234 5678</strong>
								</li>
								<li>
									Email: <strong>help@uzbektravel.com</strong>
								</li>
							</ul>
						</div>
					</div>
				</div>

				{/* Useful Apps */}
				<div className='mt-8 card p-6'>
					<h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>
						Useful Apps
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<div className='space-y-2'>
							<h3 className='font-medium text-gray-900 dark:text-white'>
								Transportation
							</h3>
							<ul className='space-y-1 text-sm text-gray-600 dark:text-gray-300'>
								<li>
									• <strong>Yandex.Taxi</strong> - Ride hailing
								</li>
								<li>
									• <strong>MyTaxi</strong> - Local taxi service
								</li>
								<li>
									• <strong>Uzbekistan Railways</strong> - Train tickets
								</li>
							</ul>
						</div>
						<div className='space-y-2'>
							<h3 className='font-medium text-gray-900 dark:text-white'>
								Navigation & Translation
							</h3>
							<ul className='space-y-1 text-sm text-gray-600 dark:text-gray-300'>
								<li>
									• <strong>Google Translate</strong> - Offline translation
								</li>
								<li>
									• <strong>Maps.me</strong> - Offline maps
								</li>
								<li>
									• <strong>Google Maps</strong> - Navigation
								</li>
							</ul>
						</div>
					</div>
				</div>

				{/* Budget Calculator */}
				<div className='mt-12'>
					<BudgetCalculator />
				</div>
			</div>
		</div>
	)
}

export default PracticalInfo
