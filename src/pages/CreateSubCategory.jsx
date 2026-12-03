import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Form, Input } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios'
import { Select } from 'antd';

const CreateSubCategory = () => {
  const [form] = Form.useForm();
  let dispatch = useDispatch()
  let user = useSelector(state => state.userinfo.value)
  const [allCategory, setAllCategory] = useState([])
  const [categoryid, setCategoryId] = useState("")


  let navigate = useNavigate()

  const onChange = value => {
  setCategoryId(value);
};
const onSearch = value => {
  console.log('search:', value);
};



  const onFinish = async values => {
    let data = await axios.post('http://localhost:5000/api/v1/product/createsubcategory',
      {
        subcategoryname: values.subcategoryname,
        subcategoryowerid: user.id,
        categoryid:categoryid


      },

    )


    if (data.data.success == "SubCategory Created") {
      toast.success("SubCategory Created")
      form.resetFields();

    } else if (data.data.error == "SubCategory Existed") {
      toast.error("SubCategory Existed")
    }

    console.log(data.data);


  }

  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  }

  
  useEffect(() => {
    async function loadCategories() {

      const response = await axios.get("http://localhost:5000/api/v1/product/viewcategory")
      setAllCategory(response.data.map(item => ({
         
            value: item._id,
            label: item.categoryname,
          
      })))

    }

    loadCategories()
  }, [])


  return (
    <Form
      form={form}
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
       <h2 className='text-center text-3xl font-bold pt-2 pb-8'>Create SubCategory</h2>


      <Form.Item
        label="SubCategory Name"
        name="subcategoryname"
        rules={[{ required: true, message: 'Please input SubCategory Name!' }]}>
        <Input />

      </Form.Item>

      <label className='ml-32' htmlFor="">Category:
        <Select
        className='ml-3! mb-4! '
        showSearch={{ optionFilterProp: 'label', onSearch }}
        placeholder="Select a person"
        onChange={onChange}
        options={allCategory}
      />
      </label>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Create SubCategory
        </Button>
      </Form.Item>

    </Form>
  )
}

export default CreateSubCategory