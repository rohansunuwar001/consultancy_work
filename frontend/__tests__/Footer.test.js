import Footer from '@/app/components/Footer'
import { render, screen } from '@testing-library/react'


describe('Footer component', () => {
  it('renders the heading UniverQuest', () => {
    render(<Footer />)
    const heading = screen.getByText('UniverQuest')
    expect(heading).toBeInTheDocument()
  })

  it('renders the description text', () => {
    render(<Footer />)
    const description = screen.getByText(/UniverQuest has helped thousands of students/i)
    expect(description).toBeInTheDocument()
  })

  it('renders the Learn More button', () => {
    render(<Footer />)
    const button = screen.getByRole('button', { name: /Learn More/i })
    expect(button).toBeInTheDocument()
  })

  it('renders the "Who Are We" section', () => {
    render(<Footer />)
    const sectionHeading = screen.getByText('Who Are We')
    expect(sectionHeading).toBeInTheDocument()
  })
})
