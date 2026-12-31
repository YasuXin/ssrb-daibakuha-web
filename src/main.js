import {
  allDeletedElement,
  authBackgroundEl, authBoxEl, authFreeBoxEl, authParentEl,
  bestChainElement,
  bestScoreElement, cannotRecreateRecordEl,
  chainElement, checkRankingButtonEl,
  commentElement,
  countDownElement, deleteAccountButtonEl, deleteAccountCloseButtonEl,
  deleteAccountContainerEl,
  deleteAccountErrorEl,
  deleteAccountSubmitButtonEl, deleteAccountSubmitFormEl, deleteHistoryButtonEl, deleteHistoryCloseButtonEl,
  deleteHistoryContainerEl,
  deleteHistoryErrorEl,
  deleteHistorySubmitButtonEl,
  deleteHistorySubmitFormEl, evaluateCommentContainerElement,
  evaluateCommentElement,
  evaluateElement,
  explosionsElement, historyButtonEl, historyCloseButtonEl,
  historyContainerEl, historyTBodyEl,
  howToPlayButtonElement,
  htpHideButtonElements,
  htpNextButtonElements,
  htpPrevButtonElements,
  htpWrapperElement,
  imageEl, internalServerErrorButtonEl,
  internalServerErrorEl,
  lastScoreElement,
  loadingBackgroundEl,
  login400ErrorEl, loginButtonEl, loginCloseButtonEl, loginContainerEl,
  loginErrorEl,
  loginNameInputEl,
  loginPasswordInputEl,
  loginSubmitButtonEl,
  loginSubmitFormEl, logoutButtonEl,
  plusScoreElement, registerRankingButtonEl, registerRankingNotAuthEl,
  reloadButtonElement,
  reloadGameButtonEl, resultAuthEl,
  resultContainerElement, resultPostErrorEl, resultRankingCloseButtonEl,
  resultRankingContainerEl, resultRankingTBodyEl,
  resultSsrbtnElement, resultYourRankingEl, resultZeroScoreEl,
  scoreElement, serverRefusedErrorEl,
  signup400ErrorEl,
  signup409ErrorEl, signupButtonEl, signupCloseButtonEl, signupContainerEl,
  signupErrorEl,
  signupNameInputEl,
  signupPasswordInputEl,
  signupSubmitButtonEl,
  signupSubmitFormEl, ssrbContainerEl,
  startGameButtonElement,
  switchOffMusicEl,
  switchOnMusicEl,
  timerElement,
  titleContainerElement, titleTextEl,
  updateName400ErrorEl,
  updateName409ErrorEl, updateNameButtonEl, updateNameCloseButtonEl,
  updateNameContainerEl,
  updateNameErrorEl,
  updateNameInputEl,
  updateNameSubmitButtonEl,
  updateNameSubmitFormEl,
  updateNewPasswordInputEl,
  updateOldPasswordInputEl,
  updatePassword400ErrorEl, updatePasswordButtonEl, updatePasswordCloseButtonEl,
  updatePasswordContainerEl,
  updatePasswordErrorEl,
  updatePasswordSubmitButtonEl,
  updatePasswordSubmitFormEl, userNameEls
} from "./elements.js";

import Matter from 'matter-js'

const base_url = import.meta.env.VITE_API_URL

const cookieKey = '__jisaku_games_access_token'
const maxAge = 1800

const myAccount = new Map()

let afterCreateRecordMyRankingAndTop10 = false // 新規レコードを一つしか送信できないようにするためのフラグ

historyCloseButtonEl.addEventListener('pointerdown', () => {
  historyContainerEl.classList.add('hidden')
})
historyButtonEl.addEventListener('pointerdown', async () => {
  historyContainerEl.classList.remove('hidden')
  await initUser()
})

signupButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.remove('hidden')
  signupContainerEl.classList.remove('hidden')
})
loginButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.remove('hidden')
  loginContainerEl.classList.remove('hidden')
})

updateNameButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.remove('hidden')
  updateNameContainerEl.classList.remove('hidden')
})
updatePasswordButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.remove('hidden')
  updatePasswordContainerEl.classList.remove('hidden')
})
deleteHistoryButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.remove('hidden')
  deleteHistoryContainerEl.classList.remove('hidden')
})
deleteAccountButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.remove('hidden')
  deleteAccountContainerEl.classList.remove('hidden')
})

signupCloseButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.add('hidden')
  signupContainerEl.classList.add('hidden')
})
loginCloseButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.add('hidden')
  loginContainerEl.classList.add('hidden')
})

updateNameCloseButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.add('hidden')
  updateNameContainerEl.classList.add('hidden')
})
updatePasswordCloseButtonEl.addEventListener('pointerdown', () => {
  authBackgroundEl.classList.add('hidden')
  updatePasswordContainerEl.classList.add('hidden')
})

deleteHistoryCloseButtonEl.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  authBackgroundEl.classList.add('hidden')
  deleteHistoryContainerEl.classList.add('hidden')
})
deleteAccountCloseButtonEl.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  authBackgroundEl.classList.add('hidden')
  deleteAccountContainerEl.classList.add('hidden')
})

resultRankingCloseButtonEl.addEventListener('pointerdown', (e) => {
  e.preventDefault()
  resultRankingContainerEl.classList.add('hidden')
})

internalServerErrorButtonEl.addEventListener('pointerdown', () => {
  internalServerErrorEl.classList.add('hidden')
})

// サインアップバリデーション
const passwordReg = /^[a-zA-Z0-9.?/-]{4,20}$/
const upperCaseReg = /[A-Z]/
const lowerCaseReg = /[a-z]/
const numberReg = /[0-9]/

let signupName = ''
let signupPassword = ''

let signupNameOk = false
let signupPasswordOk = false

signupNameInputEl.addEventListener('input', () => {
  validateSignup()
})

signupPasswordInputEl.addEventListener('input', () => {
  validateSignup()
})

const validateSignup = () => {
  signupName = signupNameInputEl.value
  signupPassword = signupPasswordInputEl.value
  signupNameOk = validateName(signupName)
  signupPasswordOk = validatePassword(signupPassword)
  if (signupNameOk && signupPasswordOk) {
    signupSubmitButtonEl.disabled = false
    signupSubmitButtonEl.classList.remove('disabled')
  } else {
    signupSubmitButtonEl.disabled = true
    signupSubmitButtonEl.classList.add('disabled')
  }
}

const validateName = (name) => {
  return name.length > 0 && name.length <= 8
}

const validatePassword = (password) => {
  if (!upperCaseReg.test(password)) return false
  if (!lowerCaseReg.test(password)) return false
  if (!numberReg.test(password)) return false
  return passwordReg.test(password);
}

// 名前の変更バリデーション
let updateName = ''

updateNameInputEl.addEventListener('input', () => {
  validateUpdateName()
})

const validateUpdateName = () => {
  updateName = updateNameInputEl.value
  if (validateName(updateName)) {
    updateNameSubmitButtonEl.disabled = false
    updateNameSubmitButtonEl.classList.remove('disabled')
  } else {
    updateNameSubmitButtonEl.disabled = true
    updateNameSubmitButtonEl.classList.add('disabled')
  }
}

// ログインバリデーション
let loginName = ''
let loginPassword = ''

let loginNameOk = false
let loginPasswordOk = false

loginNameInputEl.addEventListener('input', () => {
  validateLogin()
})

loginPasswordInputEl.addEventListener('input', () => {
  validateLogin()
})

const validateLogin = () => {
  loginName = loginNameInputEl.value
  loginPassword = loginPasswordInputEl.value
  loginNameOk = validateName(loginName)
  loginPasswordOk = validatePassword(loginPassword)
  if (loginNameOk && loginPasswordOk) {
    loginSubmitButtonEl.disabled = false
    loginSubmitButtonEl.classList.remove('disabled')
  } else {
    loginSubmitButtonEl.disabled = true
    loginSubmitButtonEl.classList.add('disabled')
  }
}

// パスワード変更バリデーション
let updateOldPassword = ''
let updateNewPassword = ''

let updateOldPasswordOk = false
let updateNewPasswordOk = false

updateOldPasswordInputEl.addEventListener('input', () => {
  validateUpdatePassword()
})

updateNewPasswordInputEl.addEventListener('input', () => {
  validateUpdatePassword()
})

const validateUpdatePassword = () => {
  updateOldPassword = updateOldPasswordInputEl.value
  updateNewPassword = updateNewPasswordInputEl.value
  updateOldPasswordOk = validatePassword(updateOldPassword)
  updateNewPasswordOk = validatePassword(updateNewPassword)
  if (updateOldPasswordOk && updateNewPasswordOk) {
    updatePasswordSubmitButtonEl.disabled = false
    updatePasswordSubmitButtonEl.classList.remove('disabled')
  } else {
    updatePasswordSubmitButtonEl.disabled = true
    updatePasswordSubmitButtonEl.classList.add('disabled')
  }
}


const convertCookieToObject = () => {
  const cookies = document.cookie

  const cookiePairs = cookies.split('; ');
  const cookieObject = {};
  cookiePairs.forEach(pair => {
    const [key, value] = pair.split('=');
    cookieObject[key] = value;
  });

  return cookieObject;
}

const throwError = async (res) => {
  const errorBody = await res.text().catch(() => "")
  const err = new Error(`HTTP ${res.status} : ${res.statusText}`)
  err.status = res.status
  err.body = errorBody
  return err
}

const throwConsoleError = (e) => {
  if (e.status === 401) {
    console.error('UNAUTHORIZED : ' + e)
  } else if (e.status === 404) {
    console.error('NOT FOUND : ' + e)
  } else if (e.status === 400) {
    console.error('BAD REQUEST : ' + e)
  } else if (e.status === 405) {
    console.error('METHOD NOT ALLOWED : ' + e)
  } else if (e.status === 409) {
    console.error('CONFLICT : ' + e)
  } else if (e.status === 500) {
    console.error('INTERNAL SERVER ERROR : ' + e)
    internalServerErrorEl.classList.remove('hidden')
  } else if (e instanceof TypeError) {
    console.error('NETWORK ERROR : ' + e)
    serverRefusedErrorEl.classList.remove('hidden')
  } else {
    console.error(e)
  }
}

const getWithAuth = async (url, fallback = null) => {
  try {
    const res = await fetch(base_url + url, {
      method: 'GET',
      credentials: "include",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${myAccount.get('token')}`
      },
    })
    if (!res.ok) {
      return await throwError(res)
    }
    return res
  } catch (e) {
    throwConsoleError(e)
    return fallback
  }
}

const post = async (url, payload = {}, fallback = null) => {
  try {
    const res = await fetch(base_url + url, {
      method: 'POST',
      credentials: "include",
      body: JSON.stringify(payload),
      headers: {
        'Content-Type': 'application/json',
      },
    })
    if (!res.ok) {
      return await throwError(res)
    }
    return res
  } catch (e) {
    throwConsoleError(e)
    return fallback
  }
}

const postWithAuth = async (url, payload = {}, fallback = null) => {
  try {
    const res = await fetch(base_url + url, {
      method: 'POST',
      credentials: "include",
      body: JSON.stringify(payload),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${myAccount.get('token')}`
      },
    })
    if (!res.ok) {
      return await throwError(res)
    }
    return res
  } catch (e) {
    throwConsoleError(e)
    return fallback
  }
}

const patchWithAuth = async (url, payload = {}, fallback = null) => {
  try {
    const res = await fetch(base_url + url, {
      method: 'PATCH',
      credentials: "include",
      body: JSON.stringify(payload),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${myAccount.get('token')}`
      },
    })
    if (!res.ok) {
      return await throwError(res)
    }
    return res
  } catch (e) {
    throwConsoleError(e)
    return fallback
  }
}

const deleteWithAuth = async (url, payload = {}, fallback = null) => {
  try {
    const res = await fetch(base_url + url, {
      method: 'DELETE',
      credentials: "include",
      body: JSON.stringify(payload),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${myAccount.get('token')}`
      },
    })
    if (!res.ok) {
      return await throwError(res)
    }
    return res
  } catch (e) {
    throwConsoleError(e)
    return fallback
  }
}

let isSubmittedFromResult = false // リザルト画面からサインアップ、ログインを行う場合、そのあとにcreateRecordMyRankingAndTop10を実行する

// サインアップ
const signupSubmit = async (e) => {
  e.preventDefault();
  loadingBackgroundEl.classList.remove('hidden')
  signupSubmitButtonEl.disabled = true
  signupSubmitButtonEl.classList.add('disabled')
  const payload = {name: signupName, password: signupPassword}
  const res = await post('/auth/signup', payload)

  signupErrorEl.classList.add('hidden')
  signup409ErrorEl.classList.add('hidden')
  signup400ErrorEl.classList.add('hidden')

  if (res.ok) {
    await setAccount(res)
    await setUser()
    if (isSubmittedFromResult && score > 0) {
      isSubmittedFromResult = false
      await createRecordMyRankingAndTop10()
    }
    authBackgroundEl.classList.add('hidden')
    updateNameContainerEl.classList.add('hidden')
    loadingBackgroundEl.classList.add('hidden')
    signupNameInputEl.value = ''
    signupPasswordInputEl.value = ''

    signupSubmitButtonEl.disabled = false
    signupSubmitButtonEl.classList.remove('disabled')

    await getMyRankings()
    createHistoryDom()

  } else {
    if (res.status === 400) signup400ErrorEl.classList.remove('hidden')
    else if (res.status === 409) signup409ErrorEl.classList.remove('hidden')
    else signupErrorEl.classList.remove('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}
signupSubmitFormEl.addEventListener('submit', signupSubmit)

// ログイン
const loginSubmit = async (e) => {
  e.preventDefault();
  loginSubmitButtonEl.disabled = true
  loginSubmitButtonEl.classList.add('disabled')
  loadingBackgroundEl.classList.remove('hidden')

  const payload = {name: loginName, password: loginPassword}
  const res = await post('/auth/login', payload)

  login400ErrorEl.classList.add('hidden')
  loginErrorEl.classList.add('hidden')

  if (res.ok) {
    await setAccount(res)
    await setUser()
    if (isSubmittedFromResult && score > 0) {
      isSubmittedFromResult = false
      await createRecordMyRankingAndTop10()
    }
    authBackgroundEl.classList.add('hidden')
    updateNameContainerEl.classList.add('hidden')
    loadingBackgroundEl.classList.add('hidden')
    loginNameInputEl.value = ''
    loginPasswordInputEl.value = ''

    loginSubmitButtonEl.disabled = false
    loginSubmitButtonEl.classList.remove('disabled')

    await getMyRankings()
    createHistoryDom()

  } else {
    if (res.status === 400) login400ErrorEl.classList.remove('hidden')
    else loginErrorEl.classList.remove('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}
loginSubmitFormEl.addEventListener('submit', loginSubmit)

// 名前の変更
const updateNameSubmit = async (e) => {
  e.preventDefault();
  updateNameSubmitButtonEl.disabled = true
  updateNameSubmitButtonEl.classList.add('disabled')
  loadingBackgroundEl.classList.remove('hidden')

  await refreshIfAccessCookieNotExists()

  const payload = {name: updateName}
  const res = await patchWithAuth('/user', payload)

  updateName400ErrorEl.classList.add('hidden')
  updateName409ErrorEl.classList.add('hidden')
  updateNameErrorEl.classList.add('hidden')

  if (res.ok) {
    const res_json = await res.json()
    myAccount.set('user', res_json)
    await setUser()
    loadingBackgroundEl.classList.add('hidden')
    authBackgroundEl.classList.add('hidden')
    updateNameContainerEl.classList.add('hidden')
    updateNameInputEl.value = ''

    updateNameSubmitButtonEl.disabled = false
    updateNameSubmitButtonEl.classList.remove('disabled')

    await getMyRankings()
    createHistoryDom()

  } else {
    if (res.status === 400) updateName400ErrorEl.classList.remove('hidden')
    else if (res.status === 409) updateName409ErrorEl.classList.remove('hidden')
    else updateNameErrorEl.classList.remove('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}
updateNameSubmitFormEl.addEventListener('submit', updateNameSubmit)

// パスワードの変更
const updatePasswordSubmit = async (e) => {
  e.preventDefault();
  updatePasswordSubmitButtonEl.disabled = true
  updatePasswordSubmitButtonEl.classList.add('disabled')
  loadingBackgroundEl.classList.remove('hidden')

  await refreshIfAccessCookieNotExists()

  const payload = {old_password: updateOldPassword, new_password: updateNewPassword}
  const res = await patchWithAuth('/password', payload)

  updatePassword400ErrorEl.classList.add('hidden')
  updatePasswordErrorEl.classList.add('hidden')

  if (res.ok) {
    const res_json = await res.json()
    myAccount.set('user', res_json)
    await setUser()
    loadingBackgroundEl.classList.add('hidden')
    authBackgroundEl.classList.add('hidden')
    updatePasswordContainerEl.classList.add('hidden')
    updateOldPasswordInputEl.value = ''
    updateNewPasswordInputEl.value = ''

    await getMyRankings()
    createHistoryDom()

  } else {
    if (res.status === 400) updatePassword400ErrorEl.classList.remove('hidden')
    else updatePasswordErrorEl.classList.remove('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}
updatePasswordSubmitFormEl.addEventListener('submit', updatePasswordSubmit)

// 記録を消す
const deleteHistorySubmit = async (e) => {
  e.preventDefault();
  deleteHistorySubmitButtonEl.disabled = true
  deleteHistorySubmitButtonEl.classList.add('disabled')
  loadingBackgroundEl.classList.remove('hidden')

  await refreshIfAccessCookieNotExists()

  const res = await deleteWithAuth('/daibakuha/ranking')

  deleteHistoryErrorEl.classList.add('hidden')

  if (res.ok) {
    const res_json = await res.json()
    myAccount.set('user', res_json)
    await setUser()
    loadingBackgroundEl.classList.add('hidden')
    authBackgroundEl.classList.add('hidden')
    deleteHistoryContainerEl.classList.add('hidden')

    deleteHistorySubmitButtonEl.disabled = false
    deleteHistorySubmitButtonEl.classList.remove('disabled')

    await getMyRankings()
    createHistoryDom()

  } else {
    deleteHistoryErrorEl.classList.remove('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}
deleteHistorySubmitFormEl.addEventListener('submit', deleteHistorySubmit)

// アカウントを消す
const deleteAccountSubmit = async (e) => {
  e.preventDefault();
  deleteAccountSubmitButtonEl.disabled = true
  deleteAccountSubmitButtonEl.classList.add('disabled')
  loadingBackgroundEl.classList.remove('hidden')

  await refreshIfAccessCookieNotExists()

  const res = await deleteWithAuth('/user')

  deleteAccountErrorEl.classList.add('hidden')

  if (res.ok) {
    myAccount.delete('token')
    myAccount.delete('user')
    myAccount.delete('myRankings')
    await setUser()
    createHistoryDom()
    historyContainerEl.classList.add('hidden')
    loadingBackgroundEl.classList.add('hidden')
    authBackgroundEl.classList.add('hidden')
    deleteAccountContainerEl.classList.add('hidden')

    deleteAccountSubmitButtonEl.disabled = false
    deleteAccountSubmitButtonEl.classList.remove('disabled')

  } else {
    deleteAccountErrorEl.classList.remove('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}
deleteAccountSubmitFormEl.addEventListener('submit', deleteAccountSubmit)

const refresh_token = async () => {

  const res = await post('/auth/refresh')

  if (res.ok) {
    await setAccount(res)
  } else {
    authBoxEl.classList.add('hidden')
    authFreeBoxEl.classList.remove('hidden')
  }
}

// ログアウト
const logout = async () => {

  loadingBackgroundEl.classList.remove('hidden')

  await refreshIfAccessCookieNotExists()

  const res = await postWithAuth('/auth/logout')

  if (res.ok) {
    resetAuthForm()
    myAccount.delete('token')
    myAccount.delete('user')
    myAccount.delete('myRankings')
    document.cookie = `${cookieKey}=; path=/; max-age=0;`

    await setUser()
    createHistoryDom()

    loadingBackgroundEl.classList.add('hidden')
  } else {
    internalServerErrorEl.classList.remove('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}
logoutButtonEl.addEventListener('pointerdown', logout)

const getCurrentUser = async () => {
  const res = await getWithAuth('/current-user').then(res => res.json())

  myAccount.set('user', res)
}

const getMyRankings = async () => {
  const res = await getWithAuth('/daibakuha/ranking')

  if (res.ok) {
    const res_json = await res.json()
    myAccount.set('myRankings', res_json)
  }
}

const refreshIfAccessCookieNotExists = async () => {
  if (!isAccessCookieExist()) {
    console.log('refresh_token')
    await refresh_token()

    await getMyRankings()
    createHistoryDom()
  }
}

const isAccessCookieExist = () => {
  let flag = false
  Object.entries(convertCookieToObject()).forEach(([key, value]) => {
    if (key === cookieKey) flag = true
  })
  return flag
}

const createRecordMyRankingAndTop10 = async () => {

  if (score === 0) {
    resultZeroScoreEl.classList.remove('hidden')
    registerRankingButtonEl.classList.add('hidden')
    return
  }

  if (afterCreateRecordMyRankingAndTop10) {
    cannotRecreateRecordEl.classList.remove('hidden')
    setTimeout(() => {
      cannotRecreateRecordEl.classList.add('hidden')
    }, 3000)
    return
  }

  loadingBackgroundEl.classList.remove('hidden')

  await refreshIfAccessCookieNotExists()

  if (myAccount.get('token') && myAccount.get('user')) {
    const res = await postWithAuth('/daibakuha/ranking', {
      score: Number(score),
      score_rank: evaluate,
      best_chain: Number(bestChain),
    })

    if (res.ok) {
      const res_json = await res.json()
      resultAuthEl.classList.remove('hidden')
      resultPostErrorEl.classList.add('hidden')
      resultYourRankingEl.innerText = res_json.my_ranking + ''
      setRankingTop10(res_json.top10)
      resultRankingContainerEl.classList.remove('hidden')
      registerRankingButtonEl.classList.add('hidden')
      checkRankingButtonEl.classList.remove('hidden')
      afterCreateRecordMyRankingAndTop10 = true
      loadingBackgroundEl.classList.add('hidden')
    } else {
      resultAuthEl.classList.add('hidden')
      resultPostErrorEl.classList.remove('hidden')
      resultRankingContainerEl.classList.remove('hidden')
      loadingBackgroundEl.classList.add('hidden')
    }
  } else {
    resultAuthEl.classList.add('hidden')
    resultPostErrorEl.classList.add('hidden')
    resultRankingContainerEl.classList.add('hidden')
    loadingBackgroundEl.classList.add('hidden')
  }
}

registerRankingButtonEl.addEventListener('pointerdown', async () => {
  await createRecordMyRankingAndTop10()
})

checkRankingButtonEl.addEventListener('pointerdown', () => {
  resultRankingContainerEl.classList.remove('hidden')
})

const setRankingTop10 = (arr) => {
  resultRankingTBodyEl.innerHTML = ''
  for (let i = 0; i < 10; i++) {
    if (arr[i]) {
      if (arr[i].token === myAccount.get('user').token) {
        const text = `
                             <tr>
                                <th>${arr[i].ranking}</th>
                                <td style="font-weight: bold; color: blue">${arr[i].name}@${arr[i].token}</td>
                                <td style="font-weight: bold; color: blue">${arr[i].score}</td>
                                <td style="font-weight: bold; color: blue">${arr[i].best_chain}</td>
                                <td style="font-weight: bold; color: blue">${arr[i].score_rank}</td>
                             </tr>
                          `
        resultRankingTBodyEl.innerHTML += text
      } else {
        const text = `
                             <tr>
                                <th>${arr[i].ranking}</th>
                                <td>${arr[i].name}@${arr[i].token}</td>
                                <td>${arr[i].score}</td>
                                <td>${arr[i].best_chain}</td>
                                <td>${arr[i].score_rank}</td>
                             </tr>
                          `
        resultRankingTBodyEl.innerHTML += text
      }

    } else {
      const text = `
                             <tr>
                                <th>${i}</th>
                                <td>-</td>
                                <td>-</td>
                                <td>-</td>
                                <td>-</td>
                             </tr>
                          `
      resultRankingTBodyEl.innerHTML += text
    }
  }
}

const resetAuthForm = () => {
  signupNameInputEl.value = ''
  signupPasswordInputEl.value = ''
  loginNameInputEl.value = ''
  loginPasswordInputEl.value = ''
  signupNameOk = false
  signupPasswordOk = false
  loginNameOk = false
  loginPasswordOk = false
  signupSubmitButtonEl.disabled = true
  signupSubmitButtonEl.classList.add('disabled')
  loginSubmitButtonEl.disabled = true
  loginSubmitButtonEl.classList.add('disabled')
  loginName = ''
  loginPassword = ''
  signupName = ''
  signupPassword = ''
  authBackgroundEl.classList.add('hidden')
  signupContainerEl.classList.add('hidden')
  loginContainerEl.classList.add('hidden')
}

// ロンドン時刻で来るので、東京時間に変換する
const createDateTimeStrFromRow = (d) => {
  const dateRow = new Date(d)
  dateRow.setHours(dateRow.getHours() + 9)
  const dateTimeArr = dateRow.toISOString().split('T')
  const dateArr = dateTimeArr[0].split('-')
  const timeArr = dateTimeArr[1].split(':')
  return dateArr[0] + '/' + dateArr[1] + '/' + dateArr[2] + '　' + timeArr[0] + ':' + timeArr[1]
}

const createHistoryDom = () => {

  const rankings = myAccount.get('myRankings')
  if (!rankings) return

  historyTBodyEl.innerHTML = ''

  if (rankings.length > 0) {
    for (let i = 0; i < rankings.length; i++) {

      if (i > 10) break

      const createdAt = createDateTimeStrFromRow(rankings[i].created_at)

      const text = `
                          <tr>
                            <th>${rankings[i].ranking}</th>
                            <td>${rankings[i].score}</td>
                            <td>${rankings[i].best_chain}</td>
                            <td>${rankings[i].score_rank}</td>
                            <td>${createdAt}</td>
                           </tr>
                          `
      historyTBodyEl.innerHTML += text
    }
  } else {
    const text = `
                          <tr>
                            <th>-</th>
                            <td>-</td>
                            <td>-</td>
                            <td>-</td>
                            <td>-</td>
                           </tr>
                        `
    historyTBodyEl.innerHTML += text
  }
}

const setAccount = async (res) => {
  resetAuthForm()
  const res_json = await res.json()
  if (res_json && res_json.access_token && res_json.user) {
    const cookieVal = encodeURIComponent(res_json.access_token)
    myAccount.set('token', cookieVal)
    myAccount.set('user', res_json.user)

    document.cookie = `${cookieKey}=${cookieVal}; path=/; max-age=${maxAge}; SameSite=Strict;`
  }
}

// myAccountの値が更新されたとき実行する
const setUser = async () => {
  const user = myAccount.get('user')

  if (user) {
    authBoxEl.classList.remove('hidden')
    authFreeBoxEl.classList.add('hidden')
    resultZeroScoreEl.classList.add('hidden')
    registerRankingButtonEl.classList.remove('hidden')
    checkRankingButtonEl.classList.add('hidden')
    registerRankingNotAuthEl.classList.add('hidden')

    for (let i = 0; i < userNameEls.length; i++) {
      const el = userNameEls[i]
      el.innerHTML = user.name + '<span class="_user_at_mark">@</span><span class="_user_token">' + user.token + '</span>'
    }
  } else {
    authBoxEl.classList.add('hidden')
    authFreeBoxEl.classList.remove('hidden')
    resultZeroScoreEl.classList.add('hidden')
    registerRankingButtonEl.classList.add('hidden')
    checkRankingButtonEl.classList.add('hidden')
    registerRankingNotAuthEl.classList.remove('hidden')
  }
}

const initUser = async () => {
  Object.entries(convertCookieToObject()).forEach(([key, value]) => {
    if (key === cookieKey) myAccount.set('token', value)
  })

  if (!myAccount.get('token')) {
    console.log('refresh_token')
    await refresh_token()
  } else {
    console.log('get_user')
    await getCurrentUser()
  }
  await setUser()
  await getMyRankings()
  createHistoryDom()
}

await initUser()


// module aliases
let Engine = Matter.Engine,
  Render = Matter.Render,
  Runner = Matter.Runner,
  Bodies = Matter.Bodies,
  Events = Matter.Events,
  Composite = Matter.Composite;

// create an engine
let engine = Engine.create();

/* 定数と変数の定義 */
// 定数
const lineWidth = 20;
//const fieldCount = 3;
const ballCount = 60
const explosionTime = 400
const explosionCount = 2;
const goldenExplosionCount = 3;
const timer = 120;

// Paths
const basicImagePath = "/";

const ssrbPath = basicImagePath + "ssrb";
const cursorPath = basicImagePath + "cursor.png";
const explosionGifPath = basicImagePath + "explosion.gif"

// Arrays
const colors = ["gray", "white", "green", "purple", "orange"];

//変数
let width = window.innerWidth / 1960 * 1200;
let height = window.innerWidth / 2 - 120;

let x_rate = window.innerWidth / 1960;

let ballRad = 60 * x_rate;
let skeletonRad = 40 * x_rate;
let goldenRad = 90 * x_rate;
let explosionWidth = 180 * x_rate
let target_scale = 0.4 * x_rate

let selectedSsrbs = []
let targets = []
let fragDraggable = false
let fragClickable = true
let currentBallCount = ballCount
let score = 0
let allDeletedSsrbs = 0
let timeInterval = timer;
let gameEnd = false;
let bestChain = 0;
let bestScore = 0;
let evaluate = '';

let currentPage = 1;
const numberOfPages = 10;

let musicOn = false;
let musicSource;
let musicAudioCtx;
let musicGainNode;

const htpList = htpWrapperElement.querySelectorAll('.htpContainer')

const loadAudio = async (src) => {
  const context = new AudioContext()
  const data = await fetch(src)
  const buffer = await data.arrayBuffer()
  return {
    buffer: await context.decodeAudioData(buffer),
    context: context
  }
}

const playBgm = async (loop, path = '') => {
  const rand = Math.floor(Math.random() * 5)
  let bgm;
  if (loop) {
    if (rand === 0) bgm = await loadAudio('musics/arashinokoukai.mp3')
    else if (rand === 1) bgm = await loadAudio('musics/arashinokoukai.mp3')
    else if (rand === 2) bgm = await loadAudio('musics/retrogamecenter.mp3')
    else if (rand === 3) bgm = await loadAudio('musics/picopicomarch.mp3')
    else bgm = await loadAudio('musics/nezuminoensoku.mp3')
  } else if (path === 'h' || path === 'l') {
    if (path === 'h') bgm = await loadAudio('musics/happytime.mp3')
    else if (path === 'l') bgm =  await loadAudio('musics/pugtoosanpo.mp3')
  }

  if (!bgm.buffer) return
  musicAudioCtx = bgm.context
  musicGainNode = musicAudioCtx.createGain()
  musicGainNode.gain.value = 0.8
  musicSource = musicAudioCtx.createBufferSource()
  musicSource.buffer = bgm.buffer
  musicSource.connect(musicGainNode)
  musicSource.loop = loop
  musicGainNode.connect(musicAudioCtx.destination)
  musicSource.start(0)

}

const bombSe1 = await loadAudio('musics/bombSE1.mp3')
const bombSe2 = await loadAudio('musics/bombSE2.mp3')
const bombSe3 = await loadAudio('musics/bombSE3.mp3')

const crapSe1 = await loadAudio('musics/crap1.mp3')
const crapSe2 = await loadAudio('musics/crap2.mp3')
const crapSe3 = await loadAudio('musics/crap3.mp3')

const clickSe = await loadAudio('musics/clickSE.mp3')
const countDownSe = await loadAudio('musics/countdown.mp3')
const startGongSe = await loadAudio('musics/startgong.mp3')
const endGongSe = await loadAudio('musics/endgong.mp3')
const ohSe1 = await loadAudio('musics/oh.mp3')
const ohSe2 = await loadAudio('musics/oh2.mp3')
const timerSe = await loadAudio('musics/timer.mp3')
const yeahSe = await loadAudio('musics/yeah.mp3')
const yellowScreamSe = await loadAudio('musics/yellowscream.mp3')

const playSound = async (obj, volume) => {
  if (!musicOn) return
  if (!obj.buffer) return
  const gainNode = obj.context.createGain()
  gainNode.gain.value = volume
  const source = obj.context.createBufferSource()
  source.buffer = obj.buffer
  source.connect(gainNode)
  gainNode.connect(obj.context.destination)
  source.start(0)
}

const playBombSe1 = async () => {
  await playSound(bombSe1, 1)
}
const playBombSe2 = async () => {
  await playSound(bombSe2, 1)
}
const playBombSe3 = async () => {
  await playSound(bombSe3, 1)
}
const playCrapSe1 = async () => {
  await playSound(crapSe1, 1)
}
const playCrapSe2 = async () => {
  await playSound(crapSe2, 1)
}
const playCrapSe3 = async () => {
  await playSound(crapSe3, 1)
}

const playClickSe = async () => {
  await playSound(clickSe, 1)
}
const playCountDownSe = async () => {
  await playSound(countDownSe, 1)
}
const playStartGongSe = async () => {
  await playSound(startGongSe, 1)
}
const playEndGongSe = async () => {
  await playSound(endGongSe, 1)
}
const playOhSe1 = async () => {
  await playSound(ohSe1, 1)
}
const playOhSe2 = async () => {
  await playSound(ohSe2, 1)
}
const playTimerSe = async () => {
  await playSound(timerSe, 1)
}
const playYeahSe = async () => {
  await playSound(yeahSe, 1)
}
const playYellowScreamSe = async () => {
  await playSound(yellowScreamSe, 1)
}

const switchOnMusic = () => {
  switchOffMusicEl.classList.add('hidden');
  switchOnMusicEl.classList.remove('hidden');
  musicOn = true;
  if (musicAudioCtx && musicSource && musicGainNode) {
    musicGainNode.gain.setValueAtTime(0.8, musicAudioCtx.currentTime);
  }
}


switchOffMusicEl.addEventListener('pointerdown', switchOnMusic);

const switchOffMusic = () => {
  switchOnMusicEl.classList.add('hidden');
  switchOffMusicEl.classList.remove('hidden');
  musicOn = false;
  if (musicAudioCtx && musicSource && musicGainNode) {
    musicGainNode.gain.setValueAtTime(0, musicAudioCtx.currentTime);
  }
}

switchOnMusicEl.addEventListener('pointerdown', switchOffMusic);

window.addEventListener('resize', () => {
  width = window.innerWidth / 1960 * 1200;
  height = window.innerWidth / 2 - 120;
  x_rate = window.innerWidth / 1960;
  ballRad = 60 * x_rate;
  skeletonRad = 40 * x_rate;
  goldenRad = 90 * x_rate;
  explosionWidth = 150 * x_rate
  target_scale = 0.4 * x_rate

  render = Render.create({
    element: document.getElementById('canvas'),
    options: {
      wireframes: false,
      width: width,
      height: height,
      background: 'transparent',
      pixelRatio: 2,
      hosBounds: true,
    },
    engine: engine
  });

  document.getElementById('canvas').firstChild.remove()
})

const showHtpNextContent = () => {

  for (let i = 1; i <= numberOfPages; i++) {
    if(htpList[i - 1].classList.contains('visibleHtpContent') && i === currentPage) {
      htpList[i - 1].classList.remove('visibleHtpContent');
      if(i === numberOfPages) {
        htpList[0].classList.add('visibleHtpContent');
      } else {
        htpList[i].classList.add('visibleHtpContent');
      }
      currentPage = currentPage === numberOfPages ? 1 : currentPage + 1;

      break;
    }
  }
}
const showHtpPrevContent = () => {

  for (let i = 1; i <= numberOfPages; i++) {
    if(htpList[i - 1].classList.contains('visibleHtpContent') && i === currentPage) {
      htpList[i - 1].classList.remove('visibleHtpContent');
      if(i === 1) {
        htpList[numberOfPages - 1].classList.add('visibleHtpContent');
      } else {
        htpList[i - 2].classList.add('visibleHtpContent');
      }
      currentPage = currentPage === 1 ? numberOfPages : currentPage - 1;

      break;
    }
  }
}
const howToPlayButtonEl = document.getElementById('howToPlayButton');
howToPlayButtonEl.addEventListener('pointerdown',() => {
  htpWrapperElement.classList.add('visibleHtp');
  htpWrapperElement.classList.remove('htpHidden');
  htpWrapperElement.classList.remove('hiddenHtp');
})

for (let i = 0; i < htpNextButtonElements.length; i++) {
  htpNextButtonElements[i].addEventListener('pointerdown', showHtpNextContent);
}
for (let i = 0; i < htpPrevButtonElements.length; i++) {
  htpPrevButtonElements[i].addEventListener('pointerdown', showHtpPrevContent);
}
for (let i = 0; i < htpHideButtonElements.length; i++) {
  htpHideButtonElements[i].addEventListener('pointerdown', () => {
    htpWrapperElement.classList.remove('visibleHtp');
    htpWrapperElement.classList.add('hiddenHtp');
  });
}
/* 関数の定義 */
// ボールを作成する関数
const createBall = (x, y, rad, imageColor) => {
  let rand = Math.floor(Math.random() * 10);
  return Bodies.circle(x, y, rad, {
    label: "ball",
    render: {
      fillStyle: colors[(imageColor - 1) % 5],
      sprite: {
        texture: ssrbPath + "-" + imageColor + "-" + rand +  ".png",
        xScale: rad / 105,
        yScale: rad / 105
      }
    },
  });
}

// 透明SSRBを作成する関数
const createSkeletonBall = (x, y, rad) => {

  return Bodies.circle(x, y, rad, {
    label: "ball",
    render: {
      fillStyle: "transparent",
      sprite: {
        texture: ssrbPath + "-0-0.png",
        xScale: rad / 105,
        yScale: rad / 105
      }
    },
  });
}

// 金色SSRBを作成する関数
const createGoldenBall = (x, y, rad) => {

  return Bodies.circle(x, y, rad, {
    label: "goldenBall",
    render: {
      fillStyle: "gold",
      sprite: {
        texture: ssrbPath + "-101-0.png",
        xScale: rad / 105,
        yScale: rad / 105
      }
    },
  });
}

const createTarget = (x, y) => {
  return Bodies.circle(x, y, 30, {
    label: "target",
    isStatic: true,
    render: {
      sprite: {
        texture: cursorPath,
        xScale: target_scale,
        yScale: target_scale,
      },
      opacity: 0.7,
    },
    collisionFilter: {
      mask: 0,
    }
  })
}

// create a renderer
let render = Render.create({
  element: document.getElementById('canvas'),
  options: {
    wireframes: false,
    width: width,
    height: height,
    background: 'transparent',
    pixelRatio: 2,
    hosBounds: true,
  },
  engine: engine
});

// 初期化処理の定義
const init = () => {
  let ground = Bodies.rectangle(
    width / 2,
    height + (lineWidth / 2),
    width + (lineWidth * 2),
    lineWidth,
    {
      isStatic: true,
      hasBounds:false,
      friction: 10
    });
  let leftWall = Bodies.rectangle(
    0 - (lineWidth / 2),
    height / 2,
    lineWidth,
    height,
    {
      isStatic: true,
      hasBounds:false,
      friction: 10
    });
  let rightWall = Bodies.rectangle(
    width + (lineWidth / 2),
    height / 2,
    lineWidth,
    height,
    {
      isStatic: true,
      hasBounds:false,
      friction: 10
    });


  Composite.add(engine.world, [ground, leftWall, rightWall]);

  for (let i = 0; i < ballCount; i++) {
    let randX = Math.floor(Math.random() * (width - 80)) + 40;
    let randY = Math.floor(Math.random() * (height - 120)) - 380;
    let rad = ballRad;

    let skeletonAppearRate = Math.ceil(Math.random() * 20);
    let goldenBallAppearRate = Math.ceil(Math.random() * 50);

    let ball = null;

    if (skeletonAppearRate === 20) {
      ball = createSkeletonBall(randX, randY, skeletonRad);
    } else if (goldenBallAppearRate === 50) {
      ball = createGoldenBall(randX, randY, goldenRad);
    } else {
      let imageColor = Math.ceil(Math.random() * 5);
      ball = createBall(randX, randY, rad, imageColor);
    }

    Composite.add(engine.world, ball);
  }

  scoreElement.innerHTML = score + "";

}
// run the renderer
Render.run(render);
// create runner
let runRunner = Runner.create();

// SSRBタイトル画像の初期処理
for (let i = 1; i <= 5; i++) {

  let imgRand1 = Math.floor(Math.random() * 8);

  let imgElement = document.createElement('img');

  imgElement.style.width = 100 / 6 + '%';

  if(imgRand1 === 0) {
    let imgRand2 = Math.floor(Math.random() * 2);
    if(imgRand2 === 0) {
      imgElement.src = basicImagePath + "ssrb-0-0.png";
    } else if(imgRand2 === 1) {
      imgElement.src = basicImagePath + "ssrb-0-10.png";
    }

  } else if(imgRand1 >= 1 && imgRand1 <= 5) {
    let imgRand2 = Math.floor(Math.random() * 20);
    imgElement.src = basicImagePath + "ssrb-" + imgRand1 + "-" + imgRand2 + ".png";

  } else if(imgRand1 === 6) {
    let imgRand2 = Math.floor(Math.random() * 2);
    if(imgRand2 === 0) {
      imgElement.src = basicImagePath + "ssrb-101-0.png";
    } else if(imgRand2 === 1) {
      imgElement.src = basicImagePath + "ssrb-101-10.png";
    }

  } else if(imgRand1 === 7) {
    imgElement.src = basicImagePath + "ssrb-100.png";
  }

  imageEl.appendChild(imgElement);
  titleTextEl.classList.remove('hidden');
}

/*
*  ゲームのコントロール関数
*
* */
// ゲームを始める
const startGame = async () => {

  if (musicSource && musicAudioCtx && musicAudioCtx) {
    musicSource.stop();
    musicSource.disconnect();
    musicSource = null;
    musicAudioCtx = null;
    musicGainNode = null;
  }

  await playCountDownSe();
  countDownElement.classList.remove('hidden');
  countDownElement.classList.add('visibleCountDown');

  afterCreateRecordMyRankingAndTop10 = false

  let countDownNum = 3;
  const countDown = setInterval(() => {
    countDownNum--;
    countDownElement.innerHTML = countDownNum + "";

    if (countDownNum === 0) {
      clearInterval(countDown);
      countDownElement.classList.add('hidden');
      countDownElement.classList.remove('visibleCountDown');
      countDownElement.innerHTML = "3";
      titleContainerElement.classList.add('hidden');
    }
  }, 1000)

  setTimeout(async () => {
    for (let i = 0; i < engine.world.bodies.length; i++) {
      let body = engine.world.bodies[i];

      Composite.clear(engine.world, body);
    }
    Engine.clear(engine);
    selectedSsrbs = []
    targets = []
    fragDraggable = false
    fragClickable = true
    currentBallCount = ballCount
    score = 0
    allDeletedSsrbs = 0
    timeInterval = timer;
    gameEnd = false;
    bestChain = 0;
    bestScore = 0;
    evaluate = '';

    timerElement.innerHTML = timeInterval;
    timerElement.style.color = "black";

    scoreElement.innerHTML = "0";
    chainElement.innerHTML = '<span style="font-size: 3vw;">0</span>  HITS!';
    allDeletedElement.innerHTML = " x 0";
    startGameButtonElement.classList.add('hidden');
    howToPlayButtonElement.classList.add('hidden');
    reloadButtonElement.classList.remove('hidden');
    resultContainerElement.classList.add('hidden');
    explosionsElement.classList.remove('hidden');
    authParentEl.classList.add('hidden');
    ssrbContainerEl.classList.remove('hidden');

    init();

    await startTimer();

    await playStartGongSe();
    await playOhSe2();

    await playBgm(true)

    if (!musicOn) musicGainNode.gain.setValueAtTime(0, musicAudioCtx.currentTime);

    // run the renderer
    Render.run(render);
    // run the engine
    Runner.run(runRunner, engine);
  }, 3200)

}

startGameButtonElement.addEventListener("pointerdown", await startGame);

// SSRBをリロードする
const reloadGame = () => {
  for (let i = 0; i < engine.world.bodies.length; i++) {
    let body = engine.world.bodies[i];

    Composite.clear(engine.world, body);
  }
  selectedSsrbs = [];
  targets = [];
  timeInterval -= 5;
  init();

  gameEnd = false;
}

reloadGameButtonEl.addEventListener("pointerdown", reloadGame);

let isStoppingGame = false
//ゲームを停止する　本番では削除する
const stopGame = async () => {

  if (isStoppingGame) return;
  isStoppingGame = true;
  Runner.stop(runRunner);
  Render.stop(render);
  gameEnd = true;

  await playEndGongSe();

  evaluateCommentContainerElement.classList.add('hidden');

  // ターゲットカーソルを削除する
  while (true) {
    let targetFlag = false; // ターゲットカーソルが一つでもあればtrueにする
    for (let i = 0; i < engine.world.bodies.length; i++) {
      let body = engine.world.bodies[i];
      setTimeout(function() {
        if(body.label === "target") {
          targetFlag = true;
          Composite.remove(engine.world, body);
        }
      }, 5)

    }
    if (!targetFlag) {
      break; // ターゲットカーソルがなければwhileから抜け出す
    }
  }

  startGameButtonElement.classList.remove('hidden');
  howToPlayButtonElement.classList.remove('hidden');
  reloadButtonElement.classList.add('hidden');
  resultContainerElement.classList.remove('hidden');
  bestScoreElement.innerHTML = bestScore.toLocaleString();
  lastScoreElement.innerHTML = score.toLocaleString();
  bestChainElement.innerHTML = bestChain + '';
  explosionsElement.classList.add('hidden');
  authParentEl.classList.remove('hidden');
  ssrbContainerEl.classList.add('hidden');

  const ssrbtnElement = document.createElement("img")
  const randSsrbtn = Math.floor(Math.random() * 13);
  ssrbtnElement.src = basicImagePath + "ssrbtn" + randSsrbtn + ".png";
  ssrbtnElement.style.width = 90 + '%';
  if (resultSsrbtnElement.children.length > 0) {
    resultSsrbtnElement.removeChild(resultSsrbtnElement.children[0]);
  }
  resultSsrbtnElement.appendChild(ssrbtnElement);

  evaluate = "";
  let evaluateComment = "";

  let path = ""

  if (score >= 1000000000 && bestChain >= 19) { // 10億
    path = 'h';
    evaluate = "SSS";
    evaluateComment = "おまえは今日からSSSRBだｗｗｗｗｗｗｗｗ";
    evaluateElement.classList.add('golden');
  } else if(score >= 400000000 && bestChain >= 18) { // 4億
    path = 'h'
    evaluate = "SS";
    evaluateComment = "おまえらすごすぎだろｗｗｗｗｗｗｗ";
    evaluateElement.classList.add('golden');
  } else if(score >= 50000000 && bestChain >= 15) { // 5千万
    path = 'h'
    evaluate = "S";
    evaluateComment = "すげー！おまえら成長したな・・・ｗｗｗｗｗﾅﾃﾞﾅﾃﾞ";
    evaluateElement.classList.add('golden');
  } else if (score >= 10000000 && bestChain >= 13) { //千万
    path = 'h'
    evaluate = "A";
    evaluateComment = "よく頑張ったなおまえらｗｗｗﾖｼﾖｼ";
    evaluateElement.classList.add('gaming');
  } else if (score >= 1000000 && bestChain >= 10) { // 百万
    path = 'l'
    evaluate = "B";
    evaluateComment = "ちょっとはやるじゃんおまえらｗｗﾖｼﾖｼ";
    evaluateElement.style.color = "blue";
  } else if (score >= 100000 && bestChain >= 7) {  // 十万
    path = 'l'
    evaluate = "C";
    evaluateComment = "まだまだだな！おまえらの成長に期待するかｗｗｗｗ";
    evaluateElement.style.color = "green";
  } else {
    path = 'l'
    evaluate = "D";
    evaluateComment = "おまえらもうちょっとがんばれよｗｗｗ";
  }
  evaluateElement.innerHTML = evaluate;
  evaluateCommentElement.innerHTML = evaluateComment;
  evaluateCommentContainerElement.classList.remove('hidden');

  if (score === 0 && myAccount.get('user')) {
    resultZeroScoreEl.classList.remove('hidden');
    registerRankingButtonEl.classList.add('hidden');
    checkRankingButtonEl.classList.add('hidden')
  }
  else {
    resultZeroScoreEl.classList.add('hidden');
    registerRankingButtonEl.classList.remove('hidden');
    checkRankingButtonEl.classList.add('hidden')
  }


  if (musicSource && musicAudioCtx && musicAudioCtx) {
    musicSource.stop();
    musicSource.disconnect();
    musicSource = null;
    musicAudioCtx = null;
    musicGainNode = null;
  }

  await playBgm(false, path);

  if (!musicOn && musicAudioCtx && musicGainNode) musicGainNode.gain.setValueAtTime(0, musicAudioCtx.currentTime);

  isStoppingGame = false;
}

/*
*　タイマー関数
*
* */
const startTimer = async () => {
  const timer = setInterval(async () => {
    timeInterval--;
    if (timeInterval < 10) {
      timerElement.style.color = "red";
    }
    timerElement.innerHTML = timeInterval;
    if(timeInterval <= 10 && timeInterval > 0) {
      await playTimerSe();
    }
    if (timeInterval <= 0) {
      timerElement.innerHTML = "0";

      await stopGame();
      clearInterval(timer);
    }
  }, 1000);

}


/*
* ここからクリック及びタッチイベント
*  */
// クリックしたときの処理
document.addEventListener("mousedown", async (event) => {
  await mouseDownEvent(event)
})


// クリックを離したときの処理
document.addEventListener("mouseup", async () => {
  await mouseUpEvent()
})


// ドラッグイベント
document.addEventListener("mousemove", async (event) => {
  await mouseMoveEvent(event)
})


// タッチが始まったときの処理
document.addEventListener("touchstart", async (events) => {

  let touches = events.changedTouches; // ユーザーがタッチした情報を取得
  if (touches.length === 1) { // 2か所以上タッチしていない状態でないと処理をしないようにする

    const event = touches[0];

    await mouseDownEvent(event)
  }
})


// タッチを離したときの処理
document.addEventListener("touchend", async (events) => {

  let touches = events.changedTouches; // ユーザーがタッチした情報を取得
  if (touches.length === 1) { // 2か所以上タッチしていない状態でないと処理をしないようにする

    await mouseUpEvent()
  }
})


// タッチムーブイベント
document.addEventListener("touchmove", async (events) => {

  let touches = events.changedTouches; // ユーザーがタッチした情報を取得
  if (touches.length === 1) { // 2か所以上タッチしていない状態でないと処理をしないようにする

    let event = touches[0];

    await mouseMoveEvent(event);
  }
})

const mouseDownEvent = async (event) => {
  if (gameEnd) return;

  fragDraggable = true;

  if(fragClickable) {

    let rect = render.canvas.getBoundingClientRect();
    let mouseX = event.clientX - rect.left;
    let mouseY = event.clientY - rect.top;

    for (let i = 0; i < engine.world.bodies.length; i++) {
      let body = engine.world.bodies[i];
      let ssrbX = body.position.x; // SSRBオブジェクトのx座標
      let ssrbY = body.position.y; // SSRBオブジェクトのｙ座標
      let rad = body.circleRadius; // SSRBオブジェクトの半径

      // SSRBオブジェクトとクリックした座標の距離を求める
      let distanceX = Math.abs(mouseX-ssrbX);
      let distanceY = Math.abs(mouseY-ssrbY);
      let distance = Math.sqrt(distanceX*distanceX + distanceY*distanceY);

      // クリック位置がSSRBオブジェクトの内側の場合、SSRBオブジェクトをターゲットにする
      // 透明SSRBは選択できない
      if (
        rad >= distance
        && (body.label === "ball" || body.label === "goldenBall")
        && body.render.fillStyle !== "transparent"
      ) {
        let img = body.render.sprite.texture
        let imgArray = img.split(".")
        let imgPathArray = imgArray[0].split("-");

        if (Number(imgPathArray[2]) < 10) {

          body.render.sprite.texture = imgPathArray[0] + "-" + imgPathArray[1] + "-" + (Number(imgPathArray[2]) + 10) + ".png";

          let target = createTarget(ssrbX, ssrbY);
          // ターゲットを選択したときに鳴らすクリック音
          await playClickSe()
          // ターゲットオブジェクトを登録する
          const ssrbArray = [img, body];
          selectedSsrbs.push(ssrbArray);
          targets.push(target);
          Composite.add(engine.world, target);

        }
      }
    }
  }
}


// クリックを離したときの処理
const mouseUpEvent = async () => {
  if (gameEnd) return;

  fragDraggable = false;

  // SSRBの画像をもとの状態に戻す
  for (let i = 0; i < engine.world.bodies.length; i++) {
    let body = engine.world.bodies[i];
    if(body.label === "ball" || body.label === "goldenBall") {
      let img = body.render.sprite.texture
      let imgArray = img.split(".")
      let imgPathArray = imgArray[0].split("-");

      if (Number(imgPathArray[2]) >= 10) {
        for (let i = 0; i < selectedSsrbs.length; i++) {
          if (body.id === selectedSsrbs[i][1].id) {
            body.render.sprite.texture = selectedSsrbs[i][0];
            break;
          }
        }
      }
    }
  }

  // ターゲットカーソルを削除する
  while (true) {
    let targetFlag = false; // ターゲットカーソルが一つでもあればtrueにする
    for (let i = 0; i < engine.world.bodies.length; i++) {
      let body = engine.world.bodies[i];
      setTimeout(function() {
        if(body.label === "target") {
          targetFlag = true;
          Composite.remove(engine.world, body);
        }
      }, 5)

    }
    if (!targetFlag) {
      break; // ターゲットカーソルがなければwhileから抜け出す
    }
  }

  // 選択されたSSRBを削除する
  // 通常SSRBなら2つ以上選択されていること、金色SSRBなら3つ以上選択されていることが条件
  if (
    (selectedSsrbs.length >= explosionCount
      && targets.length >= explosionCount
      && selectedSsrbs[0][1].label === "ball")
    || (selectedSsrbs.length >= goldenExplosionCount
      && targets.length >= goldenExplosionCount
      && selectedSsrbs[0][1].label === "goldenBall"
    )
  ) {

    // イベント発生時間中はクリックイベントができないようにする
    fragClickable = false;

    let scoreBonus = Math.ceil(Math.exp(selectedSsrbs.length) * 100 / selectedSsrbs.length - Math.random() * 100);

    if (selectedSsrbs[0][1].label === "goldenBall") {
      scoreBonus = 9999999; //1千万 - 1
    }

    if(scoreBonus >= bestScore) {
      bestScore = scoreBonus;
    }

    score += scoreBonus;
    plusScoreElement.innerHTML = '+ ' + scoreBonus.toLocaleString();
    plusScoreElement.animate(
      {
        transform: [
          'translateY(0px)',
          'translateY(-10px)',
        ],
        opacity: [1, 0]
      },
      {
        duration: 1000,
        fill: 'forwards'
      }

    )
    scoreElement.innerHTML = '<span class="anime_text">' + score.toLocaleString() + "</span>";
    if (selectedSsrbs.length >= 7) {
      chainElement.innerHTML = '<span style="font-size: 4.2vw;" class="gaming anime_text">' + selectedSsrbs.length + "</span>  HITS!";
    } else if (selectedSsrbs[0][1].label === "goldenBall") {
      chainElement.innerHTML = '<span style="font-size: 4.2vw;" class="golden anime_text">' + selectedSsrbs.length + "</span>  HITS!";
    } else  {
      chainElement.innerHTML = '<span style="font-size: 3.5vw;" class="anime_text">' + selectedSsrbs.length + "</span>  CHAINS!";
    }

    if (selectedSsrbs[0][1].label === "goldenBall") {
      await playYeahSe()
      await playYellowScreamSe();
      await playCrapSe1();
      timeInterval += 20;
      commentElement.innerHTML = '<span class="golden anime_text" style="letter-spacing:1px;">LEGEND!</span>';
    } else if (selectedSsrbs.length === 2) {
      commentElement.innerHTML = '<span style="color:gray; letter-spacing:7px;" class="anime_text">GOOD!</span>';
    } else if (selectedSsrbs.length === 3) {
      commentElement.innerHTML = '<span style="color:gray; letter-spacing:7px;" class="anime_text">NICE!</span>';
    } else if (selectedSsrbs.length === 4) {
      commentElement.innerHTML = '<span style="color:gray; letter-spacing:5px;" class="anime_text">GREAT!</span>';
    } else if (selectedSsrbs.length === 5) {
      commentElement.innerHTML = '<span style="color:blue; letter-spacing:5px;" class="anime_text">GREAT!</span>';
    } else if (selectedSsrbs.length === 6) {
      commentElement.innerHTML = '<span style="color:blue; letter-spacing:1px;" class="anime_text">EXCELLENT!</span>';
    } else if (selectedSsrbs.length === 7) {
      commentElement.innerHTML = '<span style="color:green; letter-spacing:1px;" class="anime_text">EXCELLENT!</span>';
    } else if (selectedSsrbs.length === 8) {
      commentElement.innerHTML = '<span style="color:green; letter-spacing:1px;" class="anime_text">WONDERFUL!</span>';
    } else if (selectedSsrbs.length === 9) {
      await playOhSe2()
      await playCrapSe1()
      commentElement.innerHTML = '<span class="gaming anime_text" style="letter-spacing:1px; font-size: 2.4vw;">WONDERFUL!</span>';
    } else if (selectedSsrbs.length === 10) {
      await playOhSe2()
      await playCrapSe1()
      commentElement.innerHTML = '<span class="gaming anime_text" style="letter-spacing:1px; font-size: 2.4vw;">BRILLIANT!</span>';
    } else if (selectedSsrbs.length === 11) {
      await playOhSe1()
      await playCrapSe2()
      commentElement.innerHTML = '<span class="gaming anime_text" style="letter-spacing:2px; font-size: 2.4vw;">BRILLIANT!</span>';
    } else if (selectedSsrbs.length === 12) {
      await playOhSe1()
      await playCrapSe2()
      commentElement.innerHTML = '<span class="gaming anime_text" style="letter-spacing:2px; font-size: 2.4vw;">FABULOUS!</span>';
    } else if (selectedSsrbs.length === 13) {
      await playYeahSe()
      await playYellowScreamSe();
      await playCrapSe3()
      commentElement.innerHTML = '<span class="gaming anime_text" style="letter-spacing:1px; font-size: 3vw;">FABULOUS!</span>';
    } else if (selectedSsrbs.length >= 14) {
      await playYeahSe()
      await playYellowScreamSe();
      await playCrapSe3()
      commentElement.innerHTML = '<span class="gaming anime_text" style="letter-spacing:1px; font-size: 3vw;">OUTSTANDING!</span>';
    }

    // 爆発のエフェクトを生成する
    for (let i = 0; i < engine.world.bodies.length; i++) {
      for (let j = 0; j < selectedSsrbs.length; j++) {
        if (engine.world.bodies[i].id === selectedSsrbs[j][1].id
          && ( engine.world.bodies[i].label === "ball" || engine.world.bodies[i].label === "goldenBall")) {

          let poX = Math.round(engine.world.bodies[i].position.x);
          let poY = Math.round(engine.world.bodies[i].position.y);
          let rad = Math.round(engine.world.bodies[i].circleRadius);

          let explosion = document.createElement("img");
          explosion.src = explosionGifPath;
          explosion.width = explosionWidth;
          explosion.id = "explosion" + allDeletedSsrbs;
          explosion.style.position = "absolute";

          explosion.style.left = poX + rad / 2 - explosionWidth / 1.5 + "px";
          explosion.style.top = poY + rad / 2 - explosionWidth / 1.5 + "px";

          explosionsElement.appendChild(explosion)

          setTimeout(function() {
            explosionsElement.innerHTML = "";
          }, explosionTime);
        }
      }
    }

    // 選択されたSSRBを削除する
    for (let i = 0; i < engine.world.bodies.length; i++) {
      for (let j = 0; j < selectedSsrbs.length; j++) {
        if (engine.world.bodies[i].id === selectedSsrbs[j][1].id
          && (engine.world.bodies[i].label === "ball" || engine.world.bodies[i].label === "goldenBall")) {

          currentBallCount--;
          allDeletedSsrbs++;

          // SSRBを削除する
          Composite.remove(engine.world, engine.world.bodies[i]);

        }
      }
    }

    // なぜかすべて削除されないためもう一度実行する
    while(true) {
      let flag = false;
      for (let i = 0; i < engine.world.bodies.length; i++) {
        for (let j = 0; j < selectedSsrbs.length; j++) {
          if (engine.world.bodies[i].id === selectedSsrbs[j][1].id
            && (engine.world.bodies[i].label === "ball" || engine.world.bodies[i].label === "goldenBall")) {

            flag = true;
            currentBallCount--;
            allDeletedSsrbs++;

            // SSRBを削除する
            Composite.remove(engine.world, engine.world.bodies[i]);

          }
        }
      }
      if (!flag) {
        break;
      }
    }


    // 爆発の効果音を鳴らす
    let seRandom = Math.ceil(Math.random() * 3);
    if (seRandom === 1) await playBombSe1()
    else if (seRandom === 2) await playBombSe2()
    else if (seRandom === 3) await playBombSe3()
    else await playBombSe1()

    setTimeout(function() {
      fragClickable = true;
    }, explosionTime)

  }

  // 削除した分、SSRBのオブジェクトを新たに生成する
  if (selectedSsrbs.length >= explosionCount && targets.length >= explosionCount) {
    for (let i = 0; i < selectedSsrbs.length; i++) {
      let randX = Math.floor(Math.random() * (width - 80)) + 40;
      let randY = -100;
      let rad = Math.floor(Math.random() * 5) + ballRad;

      let skeletonAppearRate = Math.ceil(Math.random() * 12);
      let goldenBallAppearRate = Math.ceil(Math.random() * 45);

      let ball = null;

      if (skeletonAppearRate === 12) {
        // 透明SSRBを生成
        ball = createSkeletonBall(randX, randY, skeletonRad);
      } else if (goldenBallAppearRate === 45) {
        ball = createGoldenBall(randX, randY, goldenRad);
      }else {
        // 通常SSRBを生成
        let imageColor = Math.ceil(Math.random() * 5);
        ball = createBall(randX, randY, rad, imageColor);
      }

      Composite.add(engine.world, ball);
    }
  }

  // 最大連鎖数を更新する
  if (selectedSsrbs.length >= bestChain && targets.length >= bestChain) {
    bestChain = selectedSsrbs.length;
  }

  // ターゲット用の二つの配列を初期化する
  selectedSsrbs = [];
  targets = [];

  // fragClickableがtrueにならないバグがあるため、保険としてもう一度処理をする
  setTimeout(function() {
    fragClickable = true;
  }, explosionTime)

  allDeletedElement.innerHTML = ' x ' + allDeletedSsrbs;

}


// ドラッグイベント
const mouseMoveEvent = async (event) => {
  if (gameEnd) {
    return;
  }
  let rect = render.canvas.getBoundingClientRect();
  let mouseX = event.clientX - rect.left;
  let mouseY = event.clientY - rect.top;

  // 最大１９連鎖まで
  if (fragDraggable && selectedSsrbs.length < 19) {

    for (let i = 0; i < engine.world.bodies.length; i++) {
      let body = engine.world.bodies[i];
      let ssrbX = body.position.x; // SSRBオブジェクトのx座標
      let ssrbY = body.position.y; // SSRBオブジェクトのｙ座標
      let rad = body.circleRadius; // SSRBオブジェクトの半径

      // SSRBオブジェクトとクリックした座標の距離を求める
      let distanceX = Math.abs(mouseX-ssrbX);
      let distanceY = Math.abs(mouseY-ssrbY);
      let distance = Math.sqrt(distanceX*distanceX + distanceY*distanceY);

      // クリック位置がSSRBオブジェクトの内側の場合、SSRBオブジェクトをターゲットにする
      if (rad >= distance && (body.label === "ball" || body.label === "goldenBall")) {
        // すでにターゲットが登録されている場合のみ処理される
        if (selectedSsrbs.length > 0 && targets.length > 0) {
          let prevSsrb = selectedSsrbs[selectedSsrbs.length - 1];
          let prevSsrbX = prevSsrb[1].position.x;
          let prevSsrbY = prevSsrb[1].position.y;
          let distanceX2 = Math.abs(ssrbX-prevSsrbX);
          let distanceY2 = Math.abs(ssrbY-prevSsrbY);
          let distance2 = Math.sqrt(distanceX2*distanceX2 + distanceY2*distanceY2);

          // 前回のSSRBと今回のSSRBの距離が非常に近い場合のみ処理する
          if (distance2 < (rad + prevSsrb[1].circleRadius) * 1.4) {
            let prevSsrbColor = selectedSsrbs[selectedSsrbs.length-1][1].render.fillStyle;

            if (prevSsrbColor === body.render.fillStyle && body.label === "goldenBall") {

            }
            // 最初に選択した猫と同じ色のSSRBのみ選択できる
            // 透明SSRBも選択できる
            // ひとつ前に透明SSRBを選択した場合は、すべてのSSRBを選択できる
            if (prevSsrbColor === body.render.fillStyle
              || body.render.fillStyle === "transparent"
              || prevSsrbColor === "transparent") {
              if ( // 金色は透明と連結できない
                !(body.render.fillStyle === "transparent" && prevSsrbColor === "gold")
                && !(body.render.fillStyle === "gold" && prevSsrbColor === "transparent")
              ) {
                let img = body.render.sprite.texture
                let imgArray = img.split(".")
                let imgPathArray = imgArray[0].split("-")
                if (Number(imgPathArray[2]) < 10) {
                  body.render.sprite.texture = imgPathArray[0] + "-" + imgPathArray[1] + "-" + (Number(imgPathArray[2]) + 10) + ".png";
                  let target = createTarget(ssrbX, ssrbY);

                  Composite.add(engine.world, target);
                  const ssrbArray = [img, body]
                  selectedSsrbs.push(ssrbArray);
                  targets.push(target);

                  // ターゲットを選択したときに鳴らすクリック音
                  await playClickSe();

                }
              }
            }
          }
        }
      }
    }
  }
}
