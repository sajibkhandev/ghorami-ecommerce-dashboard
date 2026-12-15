import React, { useEffect, useState } from 'react'
import { Flex, Space, Table, Tag } from 'antd';
import axois  from 'axios'
const ViewProduct = () => {
  const [alldata,setAllData]=useState([])
  const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    render: text => <a>{text}</a>,
  },
  {
    title: 'Image',
    dataIndex: 'image',
    key: 'image',
   render: text => <img src={text} width="40px" alt='image'/>,
  },
  {
    title: 'Regular Price',
    dataIndex: 'regularprice',
    key: 'regularprice',
  },
  {
    title: 'Sale Price',
    dataIndex: 'saleprice',
    key: 'saleprice',
  },
  {
    title: 'Slug',
    dataIndex: 'slug',
    key: 'slug',
  },
  
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => (
      <Space size="medium">
        <a>Edit</a>
        <a>Delete</a>
      </Space>
    ),
  },
];
 


useEffect(()=>{
async function alldataget(){
  let data=await axois.get("http://localhost:5000/api/v1/product/viewproduct")
  let arr=[]
  data.data.map(item=>{
    arr.push(
    {
    key: item._id,
    name: item.name,
    image:item.image,
    regularprice:item.regularprice,
    saleprice:item.saleprice,
    slug:item.slug

    },
   
    
  )
  setAllData(arr)
    
  })

 }
 alldataget()

},[])


  return (
   <Table columns={columns} dataSource={alldata} />
  )
}

export default ViewProduct