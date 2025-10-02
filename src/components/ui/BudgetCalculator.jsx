import { Calculator, Calendar, DollarSign, MapPin, Users } from 'lucide-react'
import { useState } from 'react'

const BudgetCalculator = () => {
	const [formData, setFormData] = useState({
		days: 7,
		people: 2,
		region: 'tashkent',
		accommodation: 'budget',
		meals: 'local',
		transport: 'public',
		activities: 'basic',
	})

	const [result, setResult] = useState(null)

	const prices = {
		accommodation: {
			budget: { min: 10, max: 25, name: 'Budget (Hostels, Guesthouses)' },
			mid: { min: 25, max: 60, name: 'Mid-range (Hotels)' },
			luxury: { min: 60, max: 150, name: 'Luxury (Premium Hotels)' },
		},
		meals: {
			local: {
				min: 5,
				max: 12,
				name: 'Local Food (Street food, Local restaurants)',
			},
			mixed: { min: 12, max: 25, name: 'Mixed (Local + International)' },
			upscale: { min: 25, max: 50, name: 'Upscale Dining' },
		},
		transport: {
			public: { min: 2, max: 8, name: 'Public Transport (Metro, Buses)' },
			taxi: { min: 8, max: 20, name: 'Taxis & Shared rides' },
			private: { min: 20, max: 50, name: 'Private Car/Driver' },
		},
		activities: {
			basic: { min: 5, max: 15, name: 'Basic (Museums, Walking tours)' },
			moderate: { min: 15, max: 35, name: 'Moderate (Guided tours, Shows)' },
			premium: {
				min: 35,
				max: 80,
				name: 'Premium (Private tours, Special experiences)',
			},
		},
	}

	const regionMultipliers = {
		tashkent: 1.2,
		samarkand: 1.0,
		bukhara: 1.0,
		khiva: 0.9,
		fergana: 0.8,
		andijan: 0.8,
		namangan: 0.8,
		kashkadarya: 0.9,
		surkhandarya: 0.8,
		jizzakh: 0.8,
		sirdarya: 0.8,
		navoi: 0.9,
		karakalpakstan: 0.7,
	}

	const calculateBudget = () => {
		const multiplier = regionMultipliers[formData.region] || 1.0

		const accommodationCost = prices.accommodation[formData.accommodation]
		const mealsCost = prices.meals[formData.meals]
		const transportCost = prices.transport[formData.transport]
		const activitiesCost = prices.activities[formData.activities]

		const dailyMin =
			(accommodationCost.min +
				mealsCost.min +
				transportCost.min +
				activitiesCost.min) *
			multiplier
		const dailyMax =
			(accommodationCost.max +
				mealsCost.max +
				transportCost.max +
				activitiesCost.max) *
			multiplier

		const totalMin = dailyMin * formData.days * formData.people
		const totalMax = dailyMax * formData.days * formData.people

		setResult({
			dailyMin: Math.round(dailyMin),
			dailyMax: Math.round(dailyMax),
			totalMin: Math.round(totalMin),
			totalMax: Math.round(totalMax),
			breakdown: {
				accommodation: {
					min: Math.round(accommodationCost.min * multiplier * formData.days),
					max: Math.round(accommodationCost.max * multiplier * formData.days),
					name: accommodationCost.name,
				},
				meals: {
					min: Math.round(
						mealsCost.min * multiplier * formData.days * formData.people
					),
					max: Math.round(
						mealsCost.max * multiplier * formData.days * formData.people
					),
					name: mealsCost.name,
				},
				transport: {
					min: Math.round(transportCost.min * multiplier * formData.days),
					max: Math.round(transportCost.max * multiplier * formData.days),
					name: transportCost.name,
				},
				activities: {
					min: Math.round(
						activitiesCost.min * multiplier * formData.days * formData.people
					),
					max: Math.round(
						activitiesCost.max * multiplier * formData.days * formData.people
					),
					name: activitiesCost.name,
				},
			},
		})
	}

	const handleChange = (field, value) => {
		setFormData(prev => ({
			...prev,
			[field]: value,
		}))
	}

	return (
		<div className='card p-6'>
			<div className='flex items-center space-x-3 mb-6'>
				<Calculator className='h-6 w-6 text-primary-500' />
				<h2 className='text-2xl font-bold text-gray-900 dark:text-white'>
					Budget Calculator
				</h2>
			</div>

			<div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
				{/* Form */}
				<div className='space-y-6'>
					<div className='grid grid-cols-2 gap-4'>
						<div>
							<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
								<Calendar className='h-4 w-4 inline mr-1' />
								Days
							</label>
							<input
								type='number'
								min='1'
								max='30'
								value={formData.days}
								onChange={e =>
									handleChange('days', parseInt(e.target.value) || 1)
								}
								className='input-field'
							/>
						</div>
						<div>
							<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
								<Users className='h-4 w-4 inline mr-1' />
								People
							</label>
							<input
								type='number'
								min='1'
								max='10'
								value={formData.people}
								onChange={e =>
									handleChange('people', parseInt(e.target.value) || 1)
								}
								className='input-field'
							/>
						</div>
					</div>

					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							<MapPin className='h-4 w-4 inline mr-1' />
							Primary Region
						</label>
						<select
							value={formData.region}
							onChange={e => handleChange('region', e.target.value)}
							className='input-field'
						>
							<option value='tashkent'>Tashkent City</option>
							<option value='samarkand'>Samarkand</option>
							<option value='bukhara'>Bukhara</option>
							<option value='khiva'>Khiva</option>
							<option value='fergana'>Fergana</option>
							<option value='andijan'>Andijan</option>
							<option value='namangan'>Namangan</option>
							<option value='kashkadarya'>Kashkadarya</option>
							<option value='surkhandarya'>Surkhandarya</option>
							<option value='jizzakh'>Jizzakh</option>
							<option value='sirdarya'>Sirdarya</option>
							<option value='navoi'>Navoi</option>
							<option value='karakalpakstan'>Karakalpakstan</option>
						</select>
					</div>

					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Accommodation Style
						</label>
						<select
							value={formData.accommodation}
							onChange={e => handleChange('accommodation', e.target.value)}
							className='input-field'
						>
							<option value='budget'>Budget ($10-25/night)</option>
							<option value='mid'>Mid-range ($25-60/night)</option>
							<option value='luxury'>Luxury ($60-150/night)</option>
						</select>
					</div>

					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Dining Preference
						</label>
						<select
							value={formData.meals}
							onChange={e => handleChange('meals', e.target.value)}
							className='input-field'
						>
							<option value='local'>Local Food ($5-12/day)</option>
							<option value='mixed'>Mixed Dining ($12-25/day)</option>
							<option value='upscale'>Upscale Dining ($25-50/day)</option>
						</select>
					</div>

					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Transportation
						</label>
						<select
							value={formData.transport}
							onChange={e => handleChange('transport', e.target.value)}
							className='input-field'
						>
							<option value='public'>Public Transport ($2-8/day)</option>
							<option value='taxi'>Taxis & Rides ($8-20/day)</option>
							<option value='private'>Private Car ($20-50/day)</option>
						</select>
					</div>

					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
							Activities & Tours
						</label>
						<select
							value={formData.activities}
							onChange={e => handleChange('activities', e.target.value)}
							className='input-field'
						>
							<option value='basic'>Basic ($5-15/day)</option>
							<option value='moderate'>Moderate ($15-35/day)</option>
							<option value='premium'>Premium ($35-80/day)</option>
						</select>
					</div>

					<button
						onClick={calculateBudget}
						className='w-full btn-primary flex items-center justify-center space-x-2'
					>
						<Calculator className='h-5 w-5' />
						<span>Calculate Budget</span>
					</button>
				</div>

				{/* Results */}
				<div>
					{result ? (
						<div className='space-y-6'>
							<div className='text-center p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg'>
								<h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-2'>
									Estimated Total Cost
								</h3>
								<div className='text-3xl font-bold text-primary-600 dark:text-primary-400'>
									${result.totalMin} - ${result.totalMax}
								</div>
								<p className='text-sm text-gray-600 dark:text-gray-400 mt-2'>
									For {formData.people}{' '}
									{formData.people === 1 ? 'person' : 'people'} ×{' '}
									{formData.days} days
								</p>
								<div className='text-lg text-gray-700 dark:text-gray-300 mt-2'>
									${result.dailyMin} - ${result.dailyMax} per day
								</div>
							</div>

							<div className='space-y-4'>
								<h4 className='font-semibold text-gray-900 dark:text-white'>
									Cost Breakdown:
								</h4>

								{Object.entries(result.breakdown).map(([category, data]) => (
									<div
										key={category}
										className='flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg'
									>
										<div>
											<div className='font-medium text-gray-900 dark:text-white capitalize'>
												{category}
											</div>
											<div className='text-sm text-gray-600 dark:text-gray-400'>
												{data.name}
											</div>
										</div>
										<div className='text-right'>
											<div className='font-semibold text-gray-900 dark:text-white'>
												${data.min} - ${data.max}
											</div>
										</div>
									</div>
								))}
							</div>

							<div className='p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg'>
								<h4 className='font-semibold text-blue-900 dark:text-blue-100 mb-2'>
									💡 Money-Saving Tips:
								</h4>
								<ul className='text-sm text-blue-800 dark:text-blue-200 space-y-1'>
									<li>• Stay in guesthouses for authentic local experience</li>
									<li>• Eat at local teahouses and try street food</li>
									<li>• Use shared taxis between cities</li>
									<li>• Book tours through local operators</li>
								</ul>
							</div>
						</div>
					) : (
						<div className='flex items-center justify-center h-full text-gray-500 dark:text-gray-400'>
							<div className='text-center'>
								<DollarSign className='h-16 w-16 mx-auto mb-4 opacity-50' />
								<p>
									Fill out the form and click "Calculate Budget" to see your
									estimated costs
								</p>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default BudgetCalculator
