import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SimulationPage from '@/app/simulation/page'

describe('SimulationPage', () => {
  test('renders simulation page', () => {
    render(<SimulationPage />)
    expect(screen.getByText('Simulador de Corridas')).toBeDefined()
  })

  test('displays simulation form', () => {
    render(<SimulationPage />)
    
    expect(screen.getByText('Configurar Simulação')).toBeDefined()
    expect(screen.getByPlaceholderText(/endereço de origem/i)).toBeDefined()
    expect(screen.getByPlaceholderText(/endereço de destino/i)).toBeDefined()
  })

  test('shows vehicle type options', () => {
    render(<SimulationPage />)
    
    const vehicleSelect = screen.getByDisplayValue(/econômico/i)
    expect(vehicleSelect).toBeDefined()
  })

  test('displays surge multiplier slider', () => {
    render(<SimulationPage />)
    
    const slider = screen.getByRole('slider')
    expect(slider).toBeDefined()
  })

  test('simulate button exists', () => {
    render(<SimulationPage />)
    
    const simulateButton = screen.getByText('Simular Corrida')
    expect(simulateButton).toBeDefined()
  })

  test('predefined routes section exists', () => {
    render(<SimulationPage />)
    
    expect(screen.getByText('Rotas Predefinidas')).toBeDefined()
    expect(screen.getByText('Av. Paulista, 100 - São Paulo')).toBeDefined()
  })

  test('simulate button is disabled when inputs are empty', () => {
    render(<SimulationPage />)
    
    const simulateButton = screen.getByText('Simular Corrida')
    expect(simulateButton).toBeDisabled()
  })

  test('form inputs work correctly', async () => {
    const user = userEvent.setup()
    render(<SimulationPage />)
    
    const originInput = screen.getByPlaceholderText(/endereço de origem/i)
    const destinationInput = screen.getByPlaceholderText(/endereço de destino/i)
    
    await user.type(originInput, 'Origem Teste')
    await user.type(destinationInput, 'Destino Teste')
    
    expect(originInput).toHaveValue('Origem Teste')
    expect(destinationInput).toHaveValue('Destino Teste')
  })

  test('result section shows initially empty', () => {
    render(<SimulationPage />)
    
    expect(screen.getByText('Resultado da Simulação')).toBeDefined()
    expect(screen.getByText(/configure os parâmetros/i)).toBeDefined()
  })
})
