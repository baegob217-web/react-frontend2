import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

test('로그인 버튼이 화면에 존재하는지 확인', () => {
    render(<button>로그인</button>)

    expect(
        screen.getByRole('button', { name: '로그인' })
    ).toBeInTheDocument()
})