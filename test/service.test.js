const cds = require('@sap/cds')

const { GET, POST, expect, axios } = cds.test (__dirname+'/..')
axios.defaults.auth = { username: 'alice', password: '' }

describe('service OData APIs', () => {

  it('serves service.Departments', async () => {
    const { data } = await GET `/odata/v4/service/Departments ${{ params: { $select: 'ID,name' } }}`
    expect(data.value).to.containSubset([
      {"ID":"2653641c-158c-46f4-af8d-034255b2f874","name":"name-2653641"},
    ])
  })

})
