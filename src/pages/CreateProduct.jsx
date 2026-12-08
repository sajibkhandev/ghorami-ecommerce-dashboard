import React, { useState } from 'react'
import { Button, Checkbox, Form, Input } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios'
import slugify from 'react-slugify';


const CreateProduct = () => {
    const [form] = Form.useForm();
    let dispatch=useDispatch()
    let user = useSelector(state=>state.userinfo.value)
    let [slug,setSlug]=useState('')
    let [image,setImage]=useState('')
    
    
   
    
  let navigate = useNavigate()
  const onFinish = async values => {
   
    
    let data = await axios.post('http://localhost:5000/api/v1/product/createproduct',
      {
        name: values.name,
        descripation:values.descripation,
        image:image,
        regularprice:values.regularprice,
        saleprice:values.saleprice,
        slug:slugify(slug)
      },
      {
        headers:{
          "Content-Type":"multipart/form-data"
        }
      }

    )
   
  
    if(data.data.success=="Product Created"){
      toast.success("Product Created")
       form.resetFields();

    }else if(data.data.error=="Product Existed"){
      toast.error("Product Existed")
    }

      console.log(data.data);
 
    
  }

  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  const handleImage=(e)=>{
    setImage(e.target.files[0]);
    
  }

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
      <h2 className='text-center text-3xl font-bold pt-2 pb-8'>Create Product</h2>
      <Form.Item
        label="Name"
        name="name"
        rules={[{ required: true, message: 'Please input Product Name!' }]}>
        <Input onChange={(e)=>setSlug(e.target.value)}/>
      </Form.Item>


      <Form.Item
        label="Descripation"
        name="descripation"
        rules={[{ required: true, message: 'Please input Product Descripation!' }]}>
        <Input />
      </Form.Item>

      <Form.Item
        label="Image"
        name="image"
        rules={[{ required: true, message: 'Please input Product Image!' }]}>
        <Input onChange={handleImage} type="file"/>
      </Form.Item> 

      <Form.Item
        label="Regular Price"
        name="regularprice"
        rules={[{ required: true, message: 'Please input Regular Price!' }]}>
        <Input />
      </Form.Item>
      <Form.Item
        label="Sale Price"
        name="saleprice"
        rules={[{ required: true, message: 'Please input Sale Price!' }]}>
        <Input />
      </Form.Item>

      <label className='ml-40 ' htmlFor="">Slug:

      <input className='ml-2 mb-5 border border-black/20 w-8/12 rounded-md py-1 px-3' type="text" disabled defaultValue={slugify(slug)}/>
      </label>


     


      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Create Product
        </Button>
      </Form.Item>
     
    </Form>
  )
}

export default CreateProduct