function isNumeric(value) {
  if (value === null || value === undefined || String(value).trim() === '') return false
  return !Number.isNaN(Number(String(value).replaceAll(',', '').trim()))
}

export function onPurposeAttachmentChange({ value }) {
  if (!value) return {}
  return {
    insuredAmountPerAccident: '別紙のとおり',
    insuredAmountInPeriod: '別紙のとおり',
    deductiblePerAccident: '別紙のとおり',
    coveredRisks: '別紙のとおり',
    coveredDamages: '別紙のとおり',
  }
}

export function composeClausePrint({ data }) {
  const parts = [
    data.installmentLargeFlg ? '保険料分割払（大口）' : '',
    data.installmentGeneralFlg ? '保険料分割払（一般）' : '',
    data.directDebitFirstFlg ? '初回口振' : '',
    data.creditCardPayFlg ? 'クレジットカード保険料支払' : '',
    data.coinsuranceFlg ? '共同保険特約' : '',
    data.eventCancellationClause || '',
  ]
  return { clausePrint: parts.filter(Boolean).join(' ') }
}

export function formatPurposeText({ data }) {
  const lines = []
  if (data.insurancePurpose) lines.push(data.insurancePurpose)

  if (data.purposeAttachmentYesFlg) {
    const hasAccidentAmount = Boolean(data.insuredAmountPerAccident && String(data.insuredAmountPerAccident).trim())
    if (hasAccidentAmount) {
      let value = String(data.insuredAmountPerAccident).trim()
      if (isNumeric(value)) value += '円'
      lines.push(`（支払限度額）　　　　１事故につき　${value}`)
    }
    if (data.insuredAmountInPeriod && String(data.insuredAmountInPeriod).trim()) {
      let value = String(data.insuredAmountInPeriod).trim()
      if (isNumeric(value)) value += '円'
      lines.push(`${hasAccidentAmount ? '　　　　　　　　　　　保険期間中　　' : '（支払限度額）　　　　保険期間中　　'}${value}`)
    }
    if (data.deductiblePerAccident && String(data.deductiblePerAccident).trim()) {
      let value = String(data.deductiblePerAccident).trim()
      if (isNumeric(value)) value += '千円'
      lines.push(`（免責金額）　　　　　１事故につき　${value}`)
    }
    if (data.coveredRisks) lines.push(`（担保する危険・事故）${String(data.coveredRisks).trim()}`)
    if (data.coveredDamages) lines.push(`（担保する損害）　　　${String(data.coveredDamages).trim()}`)
  } else {
    for (const index of [1, 2]) {
      const parts = []
      if (data[`coveredItem${index}`]) parts.push(String(data[`coveredItem${index}`]).trim())
      if (data[`coveredItem${index}Amount`]) parts.push(`保険金額　${String(data[`coveredItem${index}Amount`]).trim()}円`)
      if (data[`coveredItem${index}Deductible`]) parts.push(`免責金額　${String(data[`coveredItem${index}Deductible`]).trim()}千円`)
      if (parts.length) lines.push(parts.join('　'))
    }
    if (data.insuredAmountManual) lines.push(`保険金額　${String(data.insuredAmountManual).trim()}`)
  }

  return lines.join('\n')
}

export function formatInsuredPersonDisplay({ data }) {
  return data.insuredPersonAttachmentFlg ? '付属別紙のとおり' : (data.insuredPersonName || '')
}
