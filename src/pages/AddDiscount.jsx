import React, { useState } from 'react'
import { Button, Form, Input, Select } from 'antd';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios'


const AddDiscount = () => {
  const [dicounttype, setDiscountType] = useState("")
  const onFinish = async values => {


    const data = await axios.post("http://localhost:5000/api/v1/product/creatediscount", {
      discountname: values.dicountname,
      discountamount: values.dicountamount,
      discounttype: dicounttype,
      discountrange: values.dicountrange
    })

    console.log(data.data);

  }

  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  const onChange = value => {
    setDiscountType(value);
  };
  const onSearch = value => {
    console.log(value);
  };
  return (
    <Form

      name="basic"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Toaster position="bottom-center" />



      <Form.Item
        label="Discount Name"
        name="dicountname"
        rules={[{ required: true, message: 'Please input Discount Name!' }]}>
        <Input />

      </Form.Item>
      <Form.Item
        label="Discount Amount"
        name="dicountamount"
        rules={[{ required: true, message: 'Please input Discount Amount!' }]}>
        <Input />

      </Form.Item>

      <label className='ml-25!' htmlFor="">Discount Type:
        <Select
          className='ml-3! mb-5! w-[66%]'
          showSearch={{ optionFilterProp: 'label', onSearch }}
          placeholder="Select a person"
          onChange={onChange}
          options={[
            {
              value: 'fixed',
              label: 'Fixed',
            },
            {
              value: 'percentage',
              label: 'Percentage',
            },
            {
              value: 'deliverycharge',
              label: 'Delivery Charge',
            },
          ]}
        />
      </label>

      <Form.Item
        label="Discount Range"
        name="dicountrange"
        rules={[{ required: true, message: 'Please input Discount Range!' }]}>
        <Input />

      </Form.Item>




      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Create Discount
        </Button>
      </Form.Item>

    </Form>
  )
}

export default AddDiscount

