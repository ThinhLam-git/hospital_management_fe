import React from 'react'

const FormattedVND = (amount) => {
    return Number(amount).toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
  }

export default FormattedVND